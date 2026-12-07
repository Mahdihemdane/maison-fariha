"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "./StoreProvider";
import type { ProductDTO } from "@/lib/catalog-data";
import { formatTnd } from "@/lib/pricing";

export function Header() {
  const { locale, setLocale, dict, theme, toggleTheme, cartCount, wishlist, openCartDrawer } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<ProductDTO[]>([]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { products: ProductDTO[] };
          setSuggestions(data.products.slice(0, 5));
        }
      } catch {
        // Requête annulée
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const navLinks = [
    { href: "/", label: dict.nav.home },
    { href: "/boutique", label: dict.nav.shop },
    { href: "/categories", label: dict.nav.categories },
    { href: "/a-propos", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-md">
      {/* Barre d'annonce */}
      <div className="bg-neutral-950 px-4 py-1.5 text-center text-[11px] tracking-[0.14em] text-neutral-100 uppercase dark:bg-neutral-100 dark:text-neutral-950">
        {locale === "ar"
          ? "توصيل لكل ولايات تونس · الدفع عند الاستلام · توصيل مجاني فوق 180 دت"
          : "Livraison partout en Tunisie (24 gouvernorats) · Paiement à la livraison · Gratuit dès 180 DT"}
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Menu mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <BrandLogo />

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Rechercher un produit"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--bg-muted)]"
          >
            <Search className="h-4.5 w-4.5" />
          </button>

          <button
            type="button"
            onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
            aria-label="Changer de langue"
            className="inline-flex h-9 items-center justify-center rounded-full border border-[var(--border-subtle)] px-2.5 text-xs font-semibold tracking-wider hover:bg-[var(--bg-muted)]"
          >
            {locale === "fr" ? "AR" : "FR"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Changer de thème"
            className="hidden h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--bg-muted)] sm:inline-flex"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            href="/favoris"
            aria-label={dict.nav.wishlist}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--bg-muted)]"
          >
            <Heart className="h-4.5 w-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={dict.nav.cart}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full bg-neutral-950 px-3 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{dict.nav.cart}</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C5A47E] px-1 text-[10px] font-bold text-neutral-950">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Barre de recherche avec suggestions */}
      {searchOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
          <div className="relative mx-auto max-w-2xl">
            <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2">
              <Search className="h-4 w-4 text-[var(--text-secondary)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.nav.searchPlaceholder}
                autoFocus
                className="w-full bg-transparent text-sm outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs text-[var(--text-secondary)]"
                >
                  Effacer
                </button>
              )}
            </div>

            {suggestions.length > 0 && (
              <div className="mt-2 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-lg">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/produit/${item.slug}`}
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                    }}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-[var(--bg-muted)]"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.images[0] ?? "/images/products/set-celine.svg"}
                        alt={item.nameFr}
                        className="h-11 w-9 rounded-md object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium">
                          {locale === "ar" ? item.nameAr : item.nameFr}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {locale === "ar" ? item.categoryNameAr : item.categoryNameFr}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold">{formatTnd(item.priceTnd)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Drawer mobile */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-base font-medium hover:bg-[var(--bg-muted)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-xs text-[var(--text-secondary)] underline"
              >
                {dict.nav.admin}
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs"
              >
                {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                {theme === "light" ? "Mode sombre" : "Mode clair"}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
