"use client";

import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Instagram,
  MessageCircle,
  Play,
  Star,
  Truck,
} from "lucide-react";
import type { CategoryDTO, ProductDTO } from "@/lib/catalog-data";
import { CUSTOMER_REVIEWS, INSTAGRAM_FEED } from "@/lib/catalog-data";
import { buildWhatsAppLink } from "@/lib/pricing";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";

interface HomeClientProps {
  categories: CategoryDTO[];
  newArrivals: ProductDTO[];
  bestSellers: ProductDTO[];
}

export function HomeClient({ categories, newArrivals, bestSellers }: HomeClientProps) {
  const { locale, dict } = useStore();
  const whatsappHero = buildWhatsAppLink(
    "21623114276",
    "Bonjour Maison Fariha ! Je souhaite découvrir la nouvelle collection."
  );

  return (
    <div className="space-y-16 pb-20 sm:space-y-24">
      {/* 1. Hero Banner Luxe */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#FBF6EE] via-[#F6EFE4] to-[#E8DAC8] dark:from-[#171512] dark:via-[#11100F] dark:to-[#221D18]">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#C5A47E]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#D6C5B3]/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="animate-fade-up space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A47E]/40 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-neutral-900 uppercase shadow-xs backdrop-blur dark:bg-neutral-900/80 dark:text-neutral-100">
              <span className="h-2 w-2 rounded-full bg-[#C5A47E]" />
              {dict.hero.badge}
            </div>

            <h1 className="font-serif-display text-4xl leading-[1.1] font-medium tracking-tight sm:text-5xl lg:text-6xl">
              {dict.hero.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/boutique"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white shadow-md transition hover:-translate-y-0.5 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                {dict.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHero}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-900/20 bg-white/85 px-6 py-3.5 text-sm font-medium text-neutral-900 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-neutral-100/20 dark:bg-neutral-900/75 dark:text-neutral-100"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                {dict.hero.ctaSecondary}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[var(--text-secondary)]">
              <span>✨ 14,4 K+ abonnées @maisonfariha</span>
              <span>🇹🇳 24 gouvernorats livrés</span>
              <span>🤍 Paiement à la livraison</span>
            </div>
          </div>

          {/* Lookbook carte vedette */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <Link
              href="/produit/burkini-3-pieces-marbre"
              className="group relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm"
            >
              <img
                src="/images/products/burkini-marbre.svg"
                alt="Burkini 3 pièces 59 DT"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 backdrop-blur dark:bg-neutral-950/90">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                  Offre phare
                </p>
                <p className="text-sm font-medium">Burkini 3 Pièces</p>
                <p className="text-sm font-bold">
                  59 DT <span className="text-xs font-normal line-through opacity-60">79 DT</span>
                </p>
              </div>
            </Link>

            <Link
              href="/produit/set-lina-capuche-zippe"
              className="group relative mt-6 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm"
            >
              <img
                src="/images/products/set-lina-bleu.svg"
                alt="Set Lina"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 backdrop-blur dark:bg-neutral-950/90">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
                  Best-seller
                </p>
                <p className="text-sm font-medium">Set Lina</p>
                <p className="text-sm font-bold">115 DT</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Ruban défilant luxe */}
      <div className="-mt-16 overflow-hidden border-b border-[var(--border-subtle)] bg-neutral-950 py-3 text-[#E8D8CC] sm:-mt-24 dark:bg-[#1C1917]">
        <div className="animate-marquee gap-10 text-xs font-medium tracking-[0.25em] uppercase">
          <span>✦ Maison Fariha par Fariha Ben Rejeb</span>
          <span>✦ Burkini 3 Pièces à 59 DT</span>
          <span>✦ Code promo : FARIHA10 (-10%)</span>
          <span>✦ Livraison partout en Tunisie</span>
          <span>✦ Paiement à la livraison</span>
          <span>✦ Maison Fariha par Fariha Ben Rejeb</span>
          <span>✦ Burkini 3 Pièces à 59 DT</span>
          <span>✦ Code promo : FARIHA10 (-10%)</span>
          <span>✦ Livraison partout en Tunisie</span>
          <span>✦ Paiement à la livraison</span>
        </div>
      </div>

      {/* 2. Bandeau de réassurance */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:grid-cols-3 sm:gap-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-muted)]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">{dict.reassurance.deliveryTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {dict.reassurance.deliveryDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-muted)]">
              <Banknote className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">{dict.reassurance.codTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {dict.reassurance.codDesc}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-muted)]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">{dict.reassurance.whatsappTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {dict.reassurance.whatsappDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Catégories en vedette */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Collections
            </p>
            <h2 className="font-serif-display mt-1 text-2xl font-medium sm:text-3xl">
              {dict.sections.featuredCategories}
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            {dict.sections.viewAll}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:shadow-md"
            >
              <div className="aspect-[4/5] overflow-hidden bg-[var(--bg-muted)]">
                <img
                  src={cat.image}
                  alt={locale === "ar" ? cat.nameAr : cat.nameFr}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="text-sm font-medium">
                  {locale === "ar" ? cat.nameAr : cat.nameFr}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Nouveautés */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Sélection récente
            </p>
            <h2 className="font-serif-display mt-1 text-2xl font-medium sm:text-3xl">
              {dict.sections.newArrivals}
            </h2>
          </div>
          <Link
            href="/boutique?categorie=nouveautes"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            {dict.sections.viewAll}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {newArrivals.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Meilleures ventes */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Coups de cœur
            </p>
            <h2 className="font-serif-display mt-1 text-2xl font-medium sm:text-3xl">
              {dict.sections.bestSellers}
            </h2>
          </div>
          <Link
            href="/boutique?tri=populaire"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            {dict.sections.viewAll}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Suivez-nous sur Instagram */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-card)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-muted)] px-4 py-1.5 text-xs font-semibold tracking-wider uppercase">
              <Instagram className="h-4 w-4" />
              @maisonfariha
            </span>
            <h2 className="font-serif-display mt-3 text-2xl font-medium sm:text-3xl">
              {dict.sections.instagramTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {dict.sections.instagramSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_FEED.map((post) => (
              <Link
                key={post.id}
                href={`/produit/${post.productSlug}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--bg-muted)]"
              >
                <img
                  src={post.image}
                  alt={post.captionFr}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {post.isVideo && (
                  <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white">
                    <Play className="h-3.5 w-3.5 fill-white" />
                  </span>
                )}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="line-clamp-2 text-xs text-white">{post.captionFr}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://instagram.com/maisonfariha"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-6 py-2.5 text-sm font-medium hover:bg-[var(--bg-muted)]"
            >
              <Instagram className="h-4 w-4" />
              Ouvrir @maisonfariha sur Instagram
            </a>
          </div>
        </div>
      </section>

      {/* 7. Avis clientes */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Confiance
          </p>
          <h2 className="font-serif-display mt-1 text-2xl font-medium sm:text-3xl">
            {dict.sections.reviewsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500" aria-label="5 étoiles sur 5">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-500" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{review.commentFr}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-sm font-semibold">{review.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {review.city} · {review.productNameFr}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
