"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

export interface AdminVariantForm {
  size: string;
  colorName: string;
  colorHex: string;
  stock: number;
  sku?: string;
}

export interface AdminProductEditable {
  id?: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  priceTnd: number;
  compareAtPriceTnd: number | null;
  categoryId: string;
  images: string[];
  videoUrl: string | null;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isActive: boolean;
  variants: AdminVariantForm[];
}

interface AdminCategoryOption {
  id: string;
  nameFr: string;
}

interface AdminProductModalProps {
  initialProduct: AdminProductEditable | null;
  categories: AdminCategoryOption[];
  adminKey: string;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Modale complète de création et d'édition d'un produit (prix, promos, médias, variantes et stock).
 */
export function AdminProductModal({
  initialProduct,
  categories,
  adminKey,
  onClose,
  onSaved,
}: AdminProductModalProps) {
  const isEdit = Boolean(initialProduct?.id);

  const [nameFr, setNameFr] = useState(initialProduct?.nameFr ?? "");
  const [nameAr, setNameAr] = useState(initialProduct?.nameAr ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? ""
  );
  const [priceTnd, setPriceTnd] = useState(initialProduct?.priceTnd ?? 99);
  const [compareAtPriceTnd, setCompareAtPriceTnd] = useState<string>(
    initialProduct?.compareAtPriceTnd ? String(initialProduct.compareAtPriceTnd) : ""
  );
  const [descriptionFr, setDescriptionFr] = useState(
    initialProduct?.descriptionFr ??
      "Pièce élégante signée Maison Fariha, coupe moderne et finitions soignées."
  );
  const [descriptionAr, setDescriptionAr] = useState(
    initialProduct?.descriptionAr ?? "قطعة أنيقة من ميزون فريحة بتصميم عصري."
  );
  const [imagesText, setImagesText] = useState(
    (initialProduct?.images ?? ["/images/products/set-celine.svg"]).join("\n")
  );
  const [videoUrl, setVideoUrl] = useState(initialProduct?.videoUrl ?? "");
  const [isNew, setIsNew] = useState(initialProduct?.isNew ?? true);
  const [isBestSeller, setIsBestSeller] = useState(initialProduct?.isBestSeller ?? false);
  const [isFeatured, setIsFeatured] = useState(initialProduct?.isFeatured ?? true);
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);

  const [variants, setVariants] = useState<AdminVariantForm[]>(
    initialProduct?.variants.length
      ? initialProduct.variants
      : [
          { size: "S", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 5, sku: "" },
          { size: "M", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 8, sku: "" },
          { size: "L", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 5, sku: "" },
        ]
  );

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleNameFrChange = (val: string) => {
    setNameFr(val);
    if (!isEdit) {
      setSlug(slugify(val));
    }
    if (!nameAr) {
      setNameAr(val);
    }
  };

  const addVariantRow = () => {
    setVariants((prev) => [
      ...prev,
      { size: "M", colorName: "Noir", colorHex: "#141414", stock: 5, sku: "" },
    ]);
  };

  const updateVariant = (idx: number, patch: Partial<AdminVariantForm>) => {
    setVariants((prev) => prev.map((v, i) => (i === idx ? { ...v, ...patch } : v)));
  };

  const removeVariant = (idx: number) => {
    if (variants.length <= 1) return;
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSaving(true);

    const images = imagesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (images.length === 0) {
      setErrorMsg("Ajoutez au moins une URL d'image.");
      setSaving(false);
      return;
    }

    const payload = {
      nameFr: nameFr.trim(),
      nameAr: (nameAr || nameFr).trim(),
      slug: slug.trim(),
      descriptionFr: descriptionFr.trim(),
      descriptionAr: (descriptionAr || descriptionFr).trim(),
      priceTnd: Number(priceTnd),
      compareAtPriceTnd: compareAtPriceTnd.trim() ? Number(compareAtPriceTnd) : null,
      categoryId,
      images,
      videoUrl: videoUrl.trim() || null,
      isNew,
      isBestSeller,
      isFeatured,
      isActive,
      variants: variants.map((v) => ({
        size: v.size.trim(),
        colorName: v.colorName.trim(),
        colorHex: v.colorHex,
        stock: Math.max(0, Math.floor(Number(v.stock))),
        sku: v.sku?.trim() || undefined,
      })),
    };

    try {
      const endpoint = isEdit ? `/api/products/${initialProduct?.id}` : "/api/products";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error ?? "Impossible d'enregistrer le produit.");
        return;
      }

      await onSaved();
      onClose();
    } catch {
      setErrorMsg("Erreur réseau lors de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <h2 className="font-serif-display text-2xl font-medium">
            {isEdit ? `Modifier : ${initialProduct?.nameFr}` : "Nouveau produit"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-[var(--bg-muted)]"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Nom (Français) *
              </label>
              <input
                required
                value={nameFr}
                onChange={(e) => handleNameFrChange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Nom (Arabe) *
              </label>
              <input
                required
                dir="rtl"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Slug URL *
              </label>
              <input
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase())}
                placeholder="ex: set-lina-beige"
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Catégorie *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameFr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Prix & Prix barré */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Prix de vente (DT) *
              </label>
              <input
                required
                type="number"
                step="0.5"
                min="1"
                value={priceTnd}
                onChange={(e) => setPriceTnd(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Ancien prix barré (DT - optionnel)
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                value={compareAtPriceTnd}
                onChange={(e) => setCompareAtPriceTnd(e.target.value)}
                placeholder="Ex. 79"
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-xs font-medium">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} />
              Nouveauté
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isBestSeller}
                onChange={(e) => setIsBestSeller(e.target.checked)}
              />
              Meilleure vente
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              En vedette
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Visible en boutique
            </label>
          </div>

          {/* Descriptions */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Description (Français) *
              </label>
              <textarea
                required
                rows={3}
                value={descriptionFr}
                onChange={(e) => setDescriptionFr(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Description (Arabe) *
              </label>
              <textarea
                required
                dir="rtl"
                rows={3}
                value={descriptionAr}
                onChange={(e) => setDescriptionAr(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

          {/* Médias */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Images (1 URL par ligne) *
              </label>
              <textarea
                required
                rows={3}
                value={imagesText}
                onChange={(e) => setImagesText(e.target.value)}
                placeholder="/images/products/set-celine.svg"
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase text-[var(--text-secondary)]">
                URL Vidéo (optionnel)
              </label>
              <input
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://.../video.mp4"
                className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

          {/* Variantes & Stocks */}
          <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Variantes (Tailles, Couleurs & Stocks)
              </h3>
              <button
                type="button"
                onClick={addVariantRow}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium hover:bg-[var(--bg-muted)]"
              >
                <Plus className="h-3.5 w-3.5" />
                Ajouter une variante
              </button>
            </div>

            <div className="space-y-2">
              {variants.map((v, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2">
                  <input
                    required
                    value={v.size}
                    onChange={(e) => updateVariant(idx, { size: e.target.value })}
                    placeholder="Taille"
                    className="col-span-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1.5 text-xs"
                  />
                  <input
                    required
                    value={v.colorName}
                    onChange={(e) => updateVariant(idx, { colorName: e.target.value })}
                    placeholder="Couleur"
                    className="col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1.5 text-xs"
                  />
                  <input
                    type="color"
                    value={v.colorHex}
                    onChange={(e) => updateVariant(idx, { colorHex: e.target.value })}
                    aria-label="Couleur hex"
                    className="col-span-1 h-8 w-full cursor-pointer rounded border border-[var(--border-subtle)] bg-transparent"
                  />
                  <input
                    required
                    type="number"
                    min={0}
                    value={v.stock}
                    onChange={(e) => updateVariant(idx, { stock: Number(e.target.value) })}
                    placeholder="Stock"
                    className="col-span-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1.5 text-xs"
                  />
                  <input
                    value={v.sku ?? ""}
                    onChange={(e) => updateVariant(idx, { sku: e.target.value })}
                    placeholder="SKU"
                    className="col-span-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeVariant(idx)}
                    disabled={variants.length <= 1}
                    aria-label="Supprimer variante"
                    className="col-span-1 flex justify-center text-[var(--text-secondary)] hover:text-red-500 disabled:opacity-30"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {errorMsg}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950"
            >
              {saving ? "Enregistrement..." : isEdit ? "Enregistrer les modifications" : "Créer le produit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
