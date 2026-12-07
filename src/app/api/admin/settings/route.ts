import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { adminPromoSchema, adminShippingUpdateSchema } from "@/lib/schemas";
import { getStoreSettings } from "@/lib/store-service";

function isAuthorizedAdmin(req: NextRequest): boolean {
  return req.headers.get("x-admin-key") === env.ADMIN_ACCESS_KEY;
}

export async function GET(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const [settings, shippingZones, promoCodes, categories] = await Promise.all([
    getStoreSettings(),
    prisma.shippingZone.findMany({ orderBy: { governorate: "asc" } }),
    prisma.promoCode.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return NextResponse.json({ settings, shippingZones, promoCodes, categories });
}

export async function POST(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const body: unknown = await req.json();
  const parsed = adminPromoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Code promo invalide." }, { status: 400 });
  }

  try {
    const promo = await prisma.promoCode.create({
      data: {
        code: parsed.data.code,
        type: parsed.data.type,
        value: parsed.data.value,
        minOrderTnd: parsed.data.minOrderTnd ?? null,
        maxUses: parsed.data.maxUses ?? null,
        isActive: parsed.data.isActive,
      },
    });
    return NextResponse.json({ promo }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Ce code promo existe déjà." }, { status: 409 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const body = (await req.json()) as {
    freeShippingThresholdTnd?: number;
    konnectEnabled?: boolean;
    flouciEnabled?: boolean;
    shippingZone?: unknown;
    togglePromoId?: string;
    togglePromoActive?: boolean;
  };

  if (typeof body.freeShippingThresholdTnd === "number" && body.freeShippingThresholdTnd >= 0) {
    await prisma.storeSetting.update({
      where: { id: "default" },
      data: {
        freeShippingThresholdTnd: body.freeShippingThresholdTnd,
        ...(typeof body.konnectEnabled === "boolean" ? { konnectEnabled: body.konnectEnabled } : {}),
        ...(typeof body.flouciEnabled === "boolean" ? { flouciEnabled: body.flouciEnabled } : {}),
      },
    });
  }

  if (body.shippingZone) {
    const parsedZone = adminShippingUpdateSchema.safeParse(body.shippingZone);
    if (parsedZone.success) {
      await prisma.shippingZone.update({
        where: { governorate: parsedZone.data.governorate },
        data: {
          feeTnd: parsedZone.data.feeTnd,
          estimatedDays: parsedZone.data.estimatedDays,
          isActive: parsedZone.data.isActive,
        },
      });
    }
  }

  if (typeof body.togglePromoId === "string" && typeof body.togglePromoActive === "boolean") {
    await prisma.promoCode.update({
      where: { id: body.togglePromoId },
      data: { isActive: body.togglePromoActive },
    });
  }

  return NextResponse.json({ ok: true });
}
