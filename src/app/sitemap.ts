import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { getCategories, getProducts } from "@/lib/store-service";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  const staticRoutes = [
    "",
    "/boutique",
    "/categories",
    "/a-propos",
    "/contact",
    "/livraison-retours",
    "/cgv",
    "/confidentialite",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${baseUrl}/categories/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${baseUrl}/produit/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
