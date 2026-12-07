import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez l'histoire de Maison Fariha, marque tunisienne fondée par Fariha Ben Rejeb.",
};

export default function AProposPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-muted)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
        <Sparkles className="h-3.5 w-3.5" />
        Notre Histoire
      </span>

      <h1 className="font-serif-display mt-4 text-3xl font-medium sm:text-5xl">
        Maison Fariha, l&apos;élégance féminine pensée en Tunisie
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[var(--text-secondary)]">
        <p>
          Fondée par <strong className="text-[var(--text-primary)]">Fariha Ben Rejeb</strong>,
          Maison Fariha est née d&apos;une envie simple : proposer aux femmes tunisiennes des pièces
          à la fois chics, confortables et faciles à porter au quotidien, à des prix justes.
        </p>
        <p>
          De nos sets coordonnés devenus incontournables (comme le Set Lina ou le Set Céline) à
          nos vestes structurées, pyjamas doux, burkinis 3 pièces et sélections d&apos;importation,
          chaque modèle est choisi avec une attention particulière portée aux coupes, aux matières
          et aux finitions.
        </p>
        <p>
          Suivie par plus de 14 400 abonnées sur Instagram (@maisonfariha) et TikTok, la marque
          livre aujourd&apos;hui dans les 24 gouvernorats de Tunisie avec paiement à la livraison et
          accompagnement personnalisé sur WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:grid-cols-3">
        <div>
          <p className="font-serif-display text-2xl font-medium">14,4 K+</p>
          <p className="text-xs text-[var(--text-secondary)]">Abonnées sur @maisonfariha</p>
        </div>
        <div>
          <p className="font-serif-display text-2xl font-medium">24</p>
          <p className="text-xs text-[var(--text-secondary)]">Gouvernorats livrés en Tunisie</p>
        </div>
        <div>
          <p className="font-serif-display text-2xl font-medium">Lun – Sam</p>
          <p className="text-xs text-[var(--text-secondary)]">Service client 10h – 19h</p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/boutique"
          className="rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
        >
          Découvrir la boutique
        </Link>
        <a
          href="https://instagram.com/maisonfariha"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-6 py-3.5 text-sm font-medium"
        >
          <Instagram className="h-4 w-4" />
          @maisonfariha
        </a>
      </div>
    </div>
  );
}
