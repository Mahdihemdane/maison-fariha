"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatTnd } from "@/lib/pricing";

/**
 * Modale d'aperçu rapide permettant de choisir taille/couleur et d'ajouter au panier en 1 clic.
 */
export function QuickViewModal() {
  const { locale, quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  const uniqueColors = useMemo(() => {
    if (!quickViewProduct) return [];
    return Array.from(
      new Map(quickViewProduct.variants.map((v) => [v.colorName, v.colorHex])).entries()
    ).map(([name, hex]) => ({ name, hex }));
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const firstColor = uniqueColors[0]?.name ?? "";
    setSelectedColor(firstColor);
    const firstSize =
      quickViewProduct.variants.find((v) => v.colorName === firstColor && v.stock > 0)?.size ??
      quickViewProduct.variants[0]?.size ??
      "";
    setSelectedSize(firstSize);
  }, [quickViewProduct, uniqueColors]);

  if (!quickViewProduct) return null;

  const sizesForColor = quickViewProduct.variants.filter(
    (v) => v.colorName === selectedColor
  );
  const activeVariant =
    quickViewProduct.variants.find(
      (v) => v.colorName === selectedColor && v.size === selectedSize
    ) ?? sizesForColor[0];

  const handleQuickAdd = () => {
    if (!activeVariant || activeVariant.stock <= 0) return;
    addToCart({
      productId: quickViewProduct.id,
      slug: quickViewProduct.slug,
      nameFr: quickViewProduct.nameFr,
      nameAr: quickViewProduct.nameAr,
      image: quickViewProduct.images[0] ?? "/images/products/set-celine.svg",
      priceTnd: quickViewProduct.priceTnd,
      variantSize: activeVariant.size,
      variantColor: activeVariant.colorName,
      quantity: 1,
      maxStock: activeVariant.stock,
    });
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
        aria-hidden="true"
      />

      <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Fermer l'aperçu"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow dark:bg-neutral-900/90 dark:text-neutral-100"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[4/5] bg-[var(--bg-muted)]">
          <img
            src={quickViewProduct.images[0] ?? "/images/products/set-celine.svg"}
            alt={quickViewProduct.nameFr}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-gold)]">
                {locale === "ar" ? quickViewProduct.categoryNameAr : quickViewProduct.categoryNameFr}
              </p>
              <h3 className="font-serif-display mt-1 text-2xl font-medium">
                {locale === "ar" ? quickViewProduct.nameAr : quickViewProduct.nameFr}
              </h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-bold">{formatTnd(quickViewProduct.priceTnd)}</span>
                {quickViewProduct.compareAtPriceTnd &&
                  quickViewProduct.compareAtPriceTnd > quickViewProduct.priceTnd && (
                    <span className="text-sm text-[var(--text-secondary)] line-through">
                      {formatTnd(quickViewProduct.compareAtPriceTnd)}
                    </span>
                  )}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Couleur : {selectedColor}
              </p>
              <div className="flex flex-wrap gap-2">
                {uniqueColors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                      selectedColor === c.name
                        ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                        : "border-[var(--border-subtle)]"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/40"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Taille : {selectedSize}
              </p>
              <div className="flex flex-wrap gap-2">
                {sizesForColor.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    disabled={v.stock <= 0}
                    onClick={() => setSelectedSize(v.size)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      selectedSize === v.size
                        ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                        : "border-[var(--border-subtle)]"
                    } disabled:opacity-40`}
                  >
                    {v.size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!activeVariant || activeVariant.stock <= 0}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-950"
            >
              <ShoppingBag className="h-4 w-4" />
              Ajouter au panier
            </button>
            <Link
              href={`/produit/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
            >
              Voir tous les détails du produit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
