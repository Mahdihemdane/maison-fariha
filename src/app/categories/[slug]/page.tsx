import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/store-service";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return { title: "Catégorie introuvable" };
  return {
    title: cat.nameFr,
    description: cat.descriptionFr,
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const current = categories.find((c) => c.slug === slug);

  if (!current) {
    notFound();
  }

  return (
    <ShopCatalogClient
      products={products}
      categories={categories}
      initialCategory={current.slug}
      pageTitle={current.nameFr}
    />
  );
}
