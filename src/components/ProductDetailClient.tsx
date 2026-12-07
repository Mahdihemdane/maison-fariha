"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Heart, MessageCircle, Ruler, ShoppingBag, Truck, X } from "lucide-react";
import type { ProductDTO } from "@/lib/catalog-data";
import { buildWhatsAppLink, formatTnd } from "@/lib/pricing";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: ProductDTO;
  related: ProductDTO[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { locale, dict, addToCart, isInWishlist, toggleWishlist } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const uniqueColors = useMemo(
    () =>
      Array.from(
        new Map(product.variants.map((v) => [v.colorName, v.colorHex])).entries()
      ).map(([name, hex]) => ({ name, hex })),
    [product.variants]
  );

  const [selectedColor, setSelectedColor] = useState<string>(
    uniqueColors[0]?.name ?? ""
  );

  const sizesForColor = useMemo(
    () => product.variants.filter((v) => v.colorName === selectedColor),
    [product.variants, selectedColor]
  );

  const [selectedSize, setSelectedSize] = useState<string>(
    sizesForColor[0]?.size ?? product.variants[0]?.size ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const activeVariant =
    product.variants.find(
      (v) => v.colorName === selectedColor && v.size === selectedSize
    ) ?? sizesForColor[0];

  const stockAvailable = activeVariant?.stock ?? 0;
  const inWish = isInWishlist(product.id);

  const handleColorSelect = (colorName: string) => {
    setSelectedColor(colorName);
    const matching = product.variants.filter((v) => v.colorName === colorName);
    if (!matching.some((m) => m.size === selectedSize)) {
      setSelectedSize(matching[0]?.size ?? "");
    }
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!activeVariant || activeVariant.stock <= 0) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      nameFr: product.nameFr,
      nameAr: product.nameAr,
      image: product.images[0] ?? "/images/products/set-celine.svg",
      priceTnd: product.priceTnd,
      variantSize: activeVariant.size,
      variantColor: activeVariant.colorName,
      quantity,
      maxStock: activeVariant.stock,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  const whatsappDirectUrl = buildWhatsAppLink(
    "21623114276",
    `Bonjour Maison Fariha ✨\nJe souhaite commander :\n• ${product.nameFr}\n• Taille : ${activeVariant?.size ?? "-"}\n• Couleur : ${activeVariant?.colorName ?? "-"}\n• Quantité : ${quantity}\n• Prix unitaire : ${formatTnd(product.priceTnd)}`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Fil d'Ariane */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <Link href="/" className="hover:underline">Accueil</Link>
        <span>/</span>
        <Link href={`/categories/${product.categorySlug}`} className="hover:underline">
          {locale === "ar" ? product.categoryNameAr : product.categoryNameFr}
        </Link>
        <span>/</span>
        <span className="text-[var(--text-primary)]">
          {locale === "ar" ? product.nameAr : product.nameFr}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Galerie photos / vidéo */}
        <div className="space-y-4 lg:col-span-6">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
            <img
              src={product.images[activeImageIdx] ?? product.images[0] ?? "/images/products/set-celine.svg"}
              alt={locale === "ar" ? product.nameAr : product.nameFr}
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    activeImageIdx === idx
                      ? "border-neutral-950 dark:border-neutral-100"
                      : "border-transparent opacity-70"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {product.videoUrl && (
            <video
              controls
              preload="metadata"
              className="w-full rounded-2xl border border-[var(--border-subtle)]"
              src={product.videoUrl}
            />
          )}
        </div>

        {/* Informations produit */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {locale === "ar" ? product.categoryNameAr : product.categoryNameFr}
            </p>
            <h1 className="font-serif-display mt-2 text-3xl font-medium sm:text-4xl">
              {locale === "ar" ? product.nameAr : product.nameFr}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold">{formatTnd(product.priceTnd)}</span>
              {product.compareAtPriceTnd && product.compareAtPriceTnd > product.priceTnd && (
                <span className="text-base text-[var(--text-secondary)] line-through">
                  {formatTnd(product.compareAtPriceTnd)}
                </span>
              )}
            </div>
          </div>

          {/* Couleur */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {dict.product.color} : <span className="text-[var(--text-primary)]">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {uniqueColors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => handleColorSelect(color.name)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedColor === color.name
                      ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: color.hex }}
                  />
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          {/* Taille */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {dict.product.size} : <span className="text-[var(--text-primary)]">{selectedSize}</span>
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] underline underline-offset-4"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Guide des tailles
                </button>
                <span
                  className={`text-xs font-medium ${
                    stockAvailable > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"
                  }`}
                >
                  {stockAvailable > 0
                    ? `${dict.product.inStock} (${stockAvailable})`
                    : dict.product.outOfStock}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {sizesForColor.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  disabled={variant.stock <= 0}
                  onClick={() => {
                    setSelectedSize(variant.size);
                    setQuantity(1);
                  }}
                  className={`min-w-12 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                    selectedSize === variant.size
                      ? "border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  } disabled:cursor-not-allowed disabled:opacity-40`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantité & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 text-sm font-semibold"
                  aria-label="Diminuer la quantité"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, stockAvailable), q + 1))}
                  className="px-4 py-2.5 text-sm font-semibold"
                  aria-label="Augmenter la quantité"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stockAvailable <= 0}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-950"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    Ajouté au panier
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    {dict.product.addToCart}
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Ajouter aux favoris"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]"
              >
                <Heart className={`h-5 w-5 ${inWish ? "fill-red-500 text-red-500" : ""}`} />
              </button>
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/10 px-6 py-3.5 text-sm font-semibold text-[#168C43] transition hover:bg-[#25D366]/20 dark:text-[#4ade80]"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.product.orderWhatsapp}
            </a>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-xs text-[var(--text-secondary)]">
            <Truck className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
            <span>{dict.product.freeShippingNote}</span>
          </div>

          {/* Description */}
          <div className="border-t border-[var(--border-subtle)] pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              {dict.product.description}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {locale === "ar" ? product.descriptionAr : product.descriptionFr}
            </p>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[var(--border-subtle)] pt-12">
          <h2 className="font-serif-display mb-8 text-2xl font-medium">
            Vous aimerez aussi
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
      {/* Modale Guide des Tailles */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif-display text-xl font-medium">Guide des tailles (Tunisie)</h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="rounded-full p-1 hover:bg-[var(--bg-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-subtle)] text-[var(--text-secondary)] uppercase">
                <tr>
                  <th className="py-2">Taille</th>
                  <th className="py-2">Équivalent</th>
                  <th className="py-2">Poitrine (cm)</th>
                  <th className="py-2">Hanches (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                <tr><td className="py-2 font-semibold">S</td><td>36</td><td>84 – 88</td><td>90 – 94</td></tr>
                <tr><td className="py-2 font-semibold">M</td><td>38 – 40</td><td>89 – 94</td><td>95 – 100</td></tr>
                <tr><td className="py-2 font-semibold">L</td><td>42</td><td>95 – 100</td><td>101 – 106</td></tr>
                <tr><td className="py-2 font-semibold">XL</td><td>44 – 46</td><td>101 – 108</td><td>107 – 114</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
