import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { adminProductSchema } from "@/lib/schemas";
import { mapProductToDTO } from "@/lib/store-service";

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
    const body: unknown = await req.json();
    const parsed = adminProductSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données produit invalides.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const updated = await prisma.$transaction(async (tx) => {
      await tx.productVariant.deleteMany({ where: { productId: id } });

      return tx.product.update({
        where: { id },
        data: {
          slug: data.slug,
          nameFr: data.nameFr,
          nameAr: data.nameAr,
          descriptionFr: data.descriptionFr,
          descriptionAr: data.descriptionAr,
          priceTnd: data.priceTnd,
          compareAtPriceTnd: data.compareAtPriceTnd ?? null,
          categoryId: data.categoryId,
          images: JSON.stringify(data.images),
          videoUrl: data.videoUrl ?? null,
          isNew: data.isNew,
          isBestSeller: data.isBestSeller,
          isFeatured: data.isFeatured,
          isActive: data.isActive,
          variants: {
            create: data.variants,
          },
        },
        include: {
          category: { select: { slug: true, nameFr: true, nameAr: true } },
          variants: true,
        },
      });
    });

    return NextResponse.json({ product: mapProductToDTO(updated) });
  } catch (error) {
    console.error("Erreur mise à jour produit :", error);
    return NextResponse.json(
      { error: "Mise à jour impossible (slug déjà utilisé ou produit introuvable)." },
      { status: 400 }
    );
  }
}
