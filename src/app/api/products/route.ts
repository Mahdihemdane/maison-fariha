import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { adminProductSchema } from "@/lib/schemas";
import { getProducts, mapProductToDTO } from "@/lib/store-service";

function isAuthorizedAdmin(req: NextRequest): boolean {
  const key = req.headers.get("x-admin-key");
  return key === env.ADMIN_ACCESS_KEY;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.trim() ?? undefined;
  const category = searchParams.get("category")?.trim() ?? undefined;
  const includeInactive = searchParams.get("includeInactive") === "1" && isAuthorizedAdmin(req);

  if (includeInactive) {
    const rows = await prisma.product.findMany({
      include: {
        category: { select: { slug: true, nameFr: true, nameAr: true } },
        variants: true,
      },
      orderBy: [{ createdAt: "desc" }],
    });
    return NextResponse.json({ products: rows.map(mapProductToDTO) });
  }

  const products = await getProducts({
    query,
    categorySlug: category,
  });

  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès administrateur refusé." }, { status: 401 });
  }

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
    const created = await prisma.product.create({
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

    return NextResponse.json({ product: mapProductToDTO(created) }, { status: 201 });
  } catch (error) {
    console.error("Erreur création produit :", error);
    return NextResponse.json(
      { error: "Impossible de créer le produit (slug déjà utilisé ?)." },
      { status: 500 }
    );
  }
}
