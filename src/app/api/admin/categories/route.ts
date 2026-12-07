import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { adminCategorySchema } from "@/lib/schemas";

function isAuthorizedAdmin(req: NextRequest): boolean {
  return req.headers.get("x-admin-key") === env.ADMIN_ACCESS_KEY;
}

export async function POST(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const body: unknown = await req.json();
  const parsed = adminCategorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données catégorie invalides.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const category = await prisma.category.create({
      data: {
        slug: parsed.data.slug,
        nameFr: parsed.data.nameFr,
        nameAr: parsed.data.nameAr,
        descriptionFr: parsed.data.descriptionFr,
        image: parsed.data.image,
        sortOrder: parsed.data.sortOrder,
        isFeatured: parsed.data.isFeatured,
      },
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Ce slug de catégorie existe déjà." }, { status: 409 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const body: unknown = await req.json();
  const parsed = adminCategorySchema.safeParse(body);
  if (!parsed.success || !parsed.data.id) {
    return NextResponse.json({ error: "Catégorie invalide." }, { status: 400 });
  }

  try {
    const category = await prisma.category.update({
      where: { id: parsed.data.id },
      data: {
        slug: parsed.data.slug,
        nameFr: parsed.data.nameFr,
        nameAr: parsed.data.nameAr,
        descriptionFr: parsed.data.descriptionFr,
        image: parsed.data.image,
        sortOrder: parsed.data.sortOrder,
        isFeatured: parsed.data.isFeatured,
      },
    });
    return NextResponse.json({ category });
  } catch {
    return NextResponse.json({ error: "Impossible de modifier la catégorie." }, { status: 400 });
  }
}
