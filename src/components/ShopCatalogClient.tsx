"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { CategoryDTO, ProductDTO } from "@/lib/catalog-data";
import { ProductCard } from "./ProductCard";
import { useStore } from "./StoreProvider";

interface ShopCatalogClientProps {
  products: ProductDTO[];
  categories: CategoryDTO[];
  initialCategory?: string;
  pageTitle?: string;
}

type SortMode = "featured" | "price-asc" | "price-desc" | "newest";

export function ShopCatalogClient({
  products,
  categories,
  initialCategory = "tous",
  pageTitle,
}: ShopCatalogClientProps) {
  const { locale } = useStore();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState("toutes");
  const [selectedColor, setSelectedColor] = useState("toutes");
  const [maxPrice, setMaxPrice] = useState(250);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.variants.forEach((v) => set.add(v.size)));
    return Array.from(set);
  }, [products]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.variants.forEach((v) => set.add(v.colorName)));
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    const list = products.filter((product) => {
      if (selectedCategory !== "tous") {
        if (selectedCategory === "nouveautes") {
          if (!product.isNew && product.categorySlug !== "nouveautes") return false;
        } else if (product.categorySlug !== selectedCategory) {
          return false;
        }
      }
      if (product.priceTnd > maxPrice) return false;
      if (
        selectedSize !== "toutes" &&
        !product.variants.some((v) => v.size === selectedSize && v.stock > 0)
      ) {
        return false;
      }
      if (
        selectedColor !== "toutes" &&
        !product.variants.some((v) => v.colorName === selectedColor)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceTnd - b.priceTnd);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceTnd - a.priceTnd);
    }
    if (sortBy === "newest") {
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return list;
  }, [products, selectedCategory, selectedSize, selectedColor, maxPrice, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("tous");
    setSelectedSize("toutes");
    setSelectedColor("toutes");
    setMaxPrice(250);
    setSortBy("featured");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Maison Fariha
          </p>
          <h1 className="font-serif-display mt-1 text-3xl font-medium sm:text-4xl">
            {pageTitle ?? (locale === "ar" ? "المتجر" : "Boutique")}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {filtered.length} article{filtered.length > 1 ? "s" : ""} disponible
            {filtered.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtres
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Trier les produits"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm outline-none"
          >
            <option value="featured">En vedette</option>
            <option value="newest">Nouveautés</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Panneau de filtres */}
        <aside
          className={`${
            filtersOpen ? "block" : "hidden"
          } space-y-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 lg:col-span-3 lg:block lg:self-start`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Filtres</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Réinitialiser
            </button>
          </div>

          {/* Catégorie */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Catégorie
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("tous")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  selectedCategory === "tous"
                    ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                    : "border border-[var(--border-subtle)]"
                }`}
              >
                Tous
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    selectedCategory === c.slug
                      ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                      : "border border-[var(--border-subtle)]"
                  }`}
                >
                  {locale === "ar" ? c.nameAr : c.nameFr}
                </button>
              ))}
            </div>
          </div>

          {/* Taille */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Taille
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSize("toutes")}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  selectedSize === "toutes"
                    ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                    : "border border-[var(--border-subtle)]"
                }`}
              >
                Toutes
              </button>
              {availableSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium ${
                    selectedSize === size
                      ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                      : "border border-[var(--border-subtle)]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Couleur */}
          <div className="space-y-2">
            <label
              htmlFor="filter-color"
              className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              Couleur
            </label>
            <select
              id="filter-color"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
            >
              <option value="toutes">Toutes les couleurs</option>
              {availableColors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>

          {/* Prix max */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <span>Prix max</span>
              <span className="text-[var(--text-primary)]">{maxPrice} DT</span>
            </div>
            <input
              type="range"
              min={40}
              max={250}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-neutral-900 dark:accent-neutral-100"
            />
          </div>
        </aside>

        {/* Grille produits */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12 text-center">
              <p className="text-base font-medium">Aucun article ne correspond à ces critères.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
              >
                Voir toute la boutique
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
