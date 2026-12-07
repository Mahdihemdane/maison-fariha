import { prisma } from "./prisma";
import type { CategoryDTO, ProductDTO } from "./catalog-data";

function parseJsonArray(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
    return [];
  } catch {
    return [];
  }
}

export function mapProductToDTO(product: {
  id: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  priceTnd: number;
  compareAtPriceTnd: number | null;
  categoryId: string;
  images: string;
  videoUrl: string | null;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isActive: boolean;
  category: { slug: string; nameFr: string; nameAr: string };
  variants: Array<{
    id: string;
    size: string;
    colorName: string;
    colorHex: string;
    stock: number;
    sku: string | null;
  }>;
}): ProductDTO {
  return {
    id: product.id,
    slug: product.slug,
    nameFr: product.nameFr,
    nameAr: product.nameAr,
    descriptionFr: product.descriptionFr,
    descriptionAr: product.descriptionAr,
    priceTnd: product.priceTnd,
    compareAtPriceTnd: product.compareAtPriceTnd,
    categoryId: product.categoryId,
    categorySlug: product.category.slug,
    categoryNameFr: product.category.nameFr,
    categoryNameAr: product.category.nameAr,
    images: parseJsonArray(product.images),
    videoUrl: product.videoUrl,
    isNew: product.isNew,
    isBestSeller: product.isBestSeller,
    isFeatured: product.isFeatured,
    isActive: product.isActive,
    variants: product.variants,
  };
}

export async function getCategories(): Promise<CategoryDTO[]> {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

export async function getProducts(options?: {
  categorySlug?: string;
  query?: string;
  onlyNew?: boolean;
  onlyBestSeller?: boolean;
  onlyFeatured?: boolean;
}): Promise<ProductDTO[]> {
  const rows = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(options?.categorySlug && options.categorySlug !== "tous"
        ? options.categorySlug === "nouveautes"
          ? { OR: [{ isNew: true }, { category: { slug: "nouveautes" } }] }
          : { category: { slug: options.categorySlug } }
        : {}),
      ...(options?.onlyNew ? { isNew: true } : {}),
      ...(options?.onlyBestSeller ? { isBestSeller: true } : {}),
      ...(options?.onlyFeatured ? { isFeatured: true } : {}),
      ...(options?.query
        ? {
            OR: [
              { nameFr: { contains: options.query } },
              { nameAr: { contains: options.query } },
              { descriptionFr: { contains: options.query } },
            ],
          }
        : {}),
    },
    include: {
      category: { select: { slug: true, nameFr: true, nameAr: true } },
      variants: true,
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });

  return rows.map(mapProductToDTO);
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
  const row = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: { select: { slug: true, nameFr: true, nameAr: true } },
      variants: true,
    },
  });
  return row ? mapProductToDTO(row) : null;
}

export async function getShippingZones() {
  return prisma.shippingZone.findMany({
    where: { isActive: true },
    orderBy: { governorate: "asc" },
  });
}

export async function getStoreSettings() {
  const existing = await prisma.storeSetting.findUnique({ where: { id: "default" } });
  if (existing) return existing;
  return prisma.storeSetting.create({
    data: { id: "default" },
  });
}
