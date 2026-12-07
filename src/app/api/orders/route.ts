import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { createOrderSchema } from "@/lib/schemas";
import {
  buildOrdersCsv,
  buildWhatsAppLink,
  calculateOrderTotals,
  calculatePromoDiscount,
  formatTnd,
} from "@/lib/pricing";
import { getStoreSettings } from "@/lib/store-service";

function isAuthorizedAdmin(req: NextRequest): boolean {
  return req.headers.get("x-admin-key") === env.ADMIN_ACCESS_KEY;
}

export async function GET(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès administrateur refusé." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format");

  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  if (format === "csv") {
    const csv = buildOrdersCsv(orders);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="commandes-maison-fariha.csv"`,
      },
    });
  }

  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Veuillez vérifier les informations saisies.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const settings = await getStoreSettings();
    const zone = await prisma.shippingZone.findUnique({
      where: { governorate: input.governorate },
    });

    if (!zone || !zone.isActive) {
      return NextResponse.json(
        { error: "La livraison n'est pas disponible pour ce gouvernorat." },
        { status: 400 }
      );
    }

    // Vérification des produits, variantes et stocks
    let subtotalTnd = 0;
    const preparedItems: Array<{
      productId: string;
      variantId: string;
      productName: string;
      variantSize: string;
      variantColor: string;
      unitPriceTnd: number;
      quantity: number;
      lineTotalTnd: number;
    }> = [];

    for (const item of input.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { variants: true },
      });

      if (!product || !product.isActive) {
        return NextResponse.json({ error: "Un article du panier n'est plus disponible." }, { status: 400 });
      }

      const variant = product.variants.find(
        (v) => v.size === item.variantSize && v.colorName === item.variantColor
      );

      if (!variant) {
        return NextResponse.json(
          { error: `Variante introuvable pour ${product.nameFr}.` },
          { status: 400 }
        );
      }

      if (variant.stock < item.quantity) {
        return NextResponse.json(
          {
            error: `Stock insuffisant pour ${product.nameFr} (${variant.size} - ${variant.colorName}). Disponible : ${variant.stock}.`,
          },
          { status: 409 }
        );
      }

      const lineTotalTnd = Math.round(product.priceTnd * item.quantity * 100) / 100;
      subtotalTnd += lineTotalTnd;
      preparedItems.push({
        productId: product.id,
        variantId: variant.id,
        productName: product.nameFr,
        variantSize: variant.size,
        variantColor: variant.colorName,
        unitPriceTnd: product.priceTnd,
        quantity: item.quantity,
        lineTotalTnd,
      });
    }

    // Évaluation éventuelle du code promo
    let discountTnd = 0;
    let appliedPromoCode: string | null = null;
    if (input.promoCode) {
      const promo = await prisma.promoCode.findUnique({
        where: { code: input.promoCode.toUpperCase() },
      });
      const promoEval = calculatePromoDiscount(
        subtotalTnd,
        promo
          ? {
              type: promo.type === "PERCENT" ? "PERCENT" : "FIXED",
              value: promo.value,
              minOrderTnd: promo.minOrderTnd,
              isActive: promo.isActive,
              usageCount: promo.usageCount,
              maxUses: promo.maxUses,
              expiresAt: promo.expiresAt,
            }
          : null
      );

      if (!promoEval.valid) {
        return NextResponse.json({ error: promoEval.reason ?? "Code promo invalide." }, { status: 400 });
      }
      discountTnd = promoEval.discountTnd;
      appliedPromoCode = promo?.code ?? null;
    }

    const totals = calculateOrderTotals({
      subtotalTnd,
      discountTnd,
      zoneFeeTnd: zone.feeTnd,
      freeShippingThresholdTnd: settings.freeShippingThresholdTnd,
    });

    const count = await prisma.order.count();
    const orderNumber = `MF-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;

    const createdOrder = await prisma.$transaction(async (tx) => {
      for (const item of preparedItems) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      if (appliedPromoCode) {
        await tx.promoCode.update({
          where: { code: appliedPromoCode },
          data: { usageCount: { increment: 1 } },
        });
      }

      return tx.order.create({
        data: {
          orderNumber,
          customerName: input.customerName,
          customerPhone: input.customerPhone,
          governorate: input.governorate,
          city: input.city,
          address: input.address,
          note: input.note || null,
          paymentMethod: input.paymentMethod,
          status: "PENDING",
          subtotalTnd: totals.subtotalTnd,
          discountTnd: totals.discountTnd,
          shippingFeeTnd: totals.shippingFeeTnd,
          totalTnd: totals.totalTnd,
          promoCode: appliedPromoCode,
          items: {
            create: preparedItems.map((i) => ({
              productId: i.productId,
              productName: i.productName,
              variantSize: i.variantSize,
              variantColor: i.variantColor,
              unitPriceTnd: i.unitPriceTnd,
              quantity: i.quantity,
              lineTotalTnd: i.lineTotalTnd,
            })),
          },
        },
        include: { items: true },
      });
    });

    const itemsSummary = preparedItems
      .map((i) => `• ${i.quantity}x ${i.productName} (${i.variantSize}, ${i.variantColor}) — ${formatTnd(i.lineTotalTnd)}`)
      .join("\n");

    const whatsappMessage = [
      `Bonjour Maison Fariha ✨`,
      `Je souhaite confirmer ma commande *${createdOrder.orderNumber}* :`,
      itemsSummary,
      `Livraison : ${createdOrder.governorate} (${createdOrder.city})`,
      `Adresse : ${createdOrder.address}`,
      `Total à payer (${createdOrder.paymentMethod === "COD" ? "à la livraison" : createdOrder.paymentMethod}) : *${formatTnd(createdOrder.totalTnd)}*`,
      `Nom : ${createdOrder.customerName} | Tél : ${createdOrder.customerPhone}`,
    ].join("\n");

    const whatsappUrl = buildWhatsAppLink(settings.whatsappNumber, whatsappMessage);

    return NextResponse.json(
      {
        order: createdOrder,
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur création commande :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la validation de votre commande." },
      { status: 500 }
    );
  }
}
