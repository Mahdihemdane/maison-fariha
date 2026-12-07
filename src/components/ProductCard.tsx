"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import type { ProductDTO } from "@/lib/catalog-data";
import { formatTnd } from "@/lib/pricing";
import { useStore } from "./StoreProvider";

interface ProductCardProps {
  product: ProductDTO;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, isInWishlist, toggleWishlist } = useStore();
  const inWish = isInWishlist(product.id);
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorName, v.colorHex])).entries()
  );

  const hasPromo =
    product.compareAtPriceTnd !== null && product.compareAtPriceTnd > product.priceTnd;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-muted)]">
        <Link href={`/produit/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0] ?? "/images/products/set-celine.svg"}
            alt={locale === "ar" ? product.nameAr : product.nameFr}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {hasPromo && (
            <span className="rounded-full bg-neutral-950 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase">
              Promo
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-[#D6C5B3] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-neutral-950 uppercase">
              {locale === "ar" ? "جديد" : "Nouveau"}
            </span>
          )}
        </div>

        {/* Bouton favori */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Ajouter aux favoris"
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm backdrop-blur transition hover:scale-105 dark:bg-neutral-900/90 dark:text-neutral-100"
        >
          <Heart className={`h-4 w-4 ${inWish ? "fill-red-500 text-red-500" : ""}`} />
        </button>

        {totalStock === 0 && (
          <div className="absolute inset-x-0 bottom-0 bg-neutral-950/75 py-1.5 text-center text-xs font-medium text-white">
            Épuisé
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-[var(--text-secondary)]">
            {locale === "ar" ? product.categoryNameAr : product.categoryNameFr}
          </p>
          <Link href={`/produit/${product.slug}`}>
            <h3 className="mt-1 line-clamp-2 text-sm font-medium text-[var(--text-primary)] hover:underline sm:text-base">
              {locale === "ar" ? product.nameAr : product.nameFr}
            </h3>
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[var(--text-primary)]">
              {formatTnd(product.priceTnd)}
            </span>
            {hasPromo && product.compareAtPriceTnd && (
              <span className="text-xs text-[var(--text-secondary)] line-through">
                {formatTnd(product.compareAtPriceTnd)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1" aria-label="Coloris disponibles">
            {uniqueColors.slice(0, 3).map(([name, hex]) => (
              <span
                key={name}
                title={name}
                className="h-3.5 w-3.5 rounded-full border border-neutral-300 dark:border-neutral-700"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
