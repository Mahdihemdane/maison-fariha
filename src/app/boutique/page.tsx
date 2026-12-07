import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/store-service";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Boutique",
  description: "Parcourez toute la collection Maison Fariha : sets, vestes, burkinis, pyjamas et importation.",
};

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <ShopCatalogClient
      products={products}
      categories={categories}
      initialCategory={sp.categorie ?? "tous"}
    />
  );
}
