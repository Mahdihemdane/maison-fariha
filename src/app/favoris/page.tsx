"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ProductDTO } from "@/lib/catalog-data";
import { useStore } from "@/components/StoreProvider";
import { ProductCard } from "@/components/ProductCard";

export default function FavorisPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data: { products: ProductDTO[] }) => {
        setProducts(data.products);
      })
      .finally(() => setLoading(false));
  }, []);

  const favoriteProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif-display text-3xl font-medium">Mes Favoris</h1>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Retrouvez vos coups de cœur Maison Fariha enregistrés.
      </p>

      {loading ? (
        <p className="mt-10 text-sm text-[var(--text-secondary)]">Chargement...</p>
      ) : favoriteProducts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center">
          <p className="text-base font-medium">Votre liste de souhaits est vide.</p>
          <Link
            href="/boutique"
            className="mt-4 inline-block rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
          >
            Découvrir la boutique
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {favoriteProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
