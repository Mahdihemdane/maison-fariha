import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";

function isAuthorizedAdmin(req: NextRequest): boolean {
  return req.headers.get("x-admin-key") === env.ADMIN_ACCESS_KEY;
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = (await req.json()) as {
      priceTnd?: number;
      compareAtPriceTnd?: number | null;
      variantStockUpdates?: Array<{ id: string; stock: number }>;
    };

    if (typeof body.priceTnd === "number" && body.priceTnd > 0) {
      await prisma.product.update({
        where: { id },
        data: {
          priceTnd: body.priceTnd,
          compareAtPriceTnd:
            body.compareAtPriceTnd === undefined ? undefined : body.compareAtPriceTnd,
        },
      });
    }

    if (Array.isArray(body.variantStockUpdates)) {
      for (const upd of body.variantStockUpdates) {
        if (typeof upd.id === "string" && typeof upd.stock === "number" && upd.stock >= 0) {
          await prisma.productVariant.update({
            where: { id: upd.id },
            data: { stock: Math.floor(upd.stock) },
          });
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Mise à jour impossible." }, { status: 400 });
  }
}
