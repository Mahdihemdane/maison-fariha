"use client";

import Link from "next/link";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "./StoreProvider";

export function Footer() {
  const { dict } = useStore();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <BrandLogo />
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {dict.tagline}. Fondée par Fariha Ben Rejeb en Tunisie.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://instagram.com/maisonfariha"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Maison Fariha"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.tiktok.com/@maisonfariha"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-full border border-[var(--border-subtle)] px-3 text-xs font-medium hover:bg-[var(--bg-muted)]"
            >
              TikTok @maisonfariha
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Boutique</h3>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li><Link href="/boutique" className="hover:text-[var(--text-primary)]">Tous les articles</Link></li>
            <li><Link href="/categories/sets" className="hover:text-[var(--text-primary)]">Sets & Survêtements</Link></li>
            <li><Link href="/categories/vestes" className="hover:text-[var(--text-primary)]">Vestes</Link></li>
            <li><Link href="/categories/burkinis" className="hover:text-[var(--text-primary)]">Burkinis</Link></li>
            <li><Link href="/categories/pyjamas" className="hover:text-[var(--text-primary)]">Pyjamas</Link></li>
            <li><Link href="/categories/importation" className="hover:text-[var(--text-primary)]">Importation</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">{dict.footer.legal}</h3>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li><Link href="/a-propos" className="hover:text-[var(--text-primary)]">À propos de Maison Fariha</Link></li>
            <li><Link href="/livraison-retours" className="hover:text-[var(--text-primary)]">{dict.footer.shippingReturns}</Link></li>
            <li><Link href="/cgv" className="hover:text-[var(--text-primary)]">{dict.footer.terms}</Link></li>
            <li><Link href="/confidentialite" className="hover:text-[var(--text-primary)]">{dict.footer.privacy}</Link></li>
            <li><Link href="/admin" className="hover:text-[var(--text-primary)]">Espace Administration</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-[var(--text-secondary)]">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            Service Client
          </h3>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0" />
            <a href="tel:+21623114276" className="font-medium text-[var(--text-primary)]">
              23 114 276
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" />
            <span>{dict.footer.hours}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{dict.footer.delivery}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] px-4 py-5 text-center text-xs text-[var(--text-secondary)]">
        © {new Date().getFullYear()} Maison Fariha — {dict.footer.rights} · Développé par{" "}
        <span className="font-semibold text-[var(--text-primary)]">Mahdi HEMDANE</span>
      </div>
    </footer>
  );
}
