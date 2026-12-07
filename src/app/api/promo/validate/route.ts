import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validatePromoSchema } from "@/lib/schemas";
import { calculatePromoDiscount } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    const parsed = validatePromoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Code promo invalide." }, { status: 400 });
    }

    const promo = await prisma.promoCode.findUnique({
      where: { code: parsed.data.code.toUpperCase() },
    });

    const result = calculatePromoDiscount(
      parsed.data.subtotalTnd,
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

    if (!result.valid) {
      return NextResponse.json({ valid: false, error: result.reason }, { status: 400 });
    }

    return NextResponse.json({
      valid: true,
      code: promo?.code,
      discountTnd: result.discountTnd,
    });
  } catch {
    return NextResponse.json({ error: "Erreur lors de la vérification du code." }, { status: 500 });
  }
}
