import { getCategories, getProducts } from "@/lib/store-service";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, newArrivals, bestSellers] = await Promise.all([
    getCategories(),
    getProducts({ onlyNew: true }),
    getProducts({ onlyBestSeller: true }),
  ]);

  return (
    <HomeClient
      categories={categories}
      newArrivals={newArrivals}
      bestSellers={bestSellers}
    />
  );
}
