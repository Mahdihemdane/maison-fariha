import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Livraison et retours",
  description: "Conditions de livraison dans les 24 gouvernorats tunisiens et politique d'échange Maison Fariha.",
};

export default function LivraisonRetoursPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif-display text-3xl font-medium sm:text-4xl">
        Livraison et retours
      </h1>

      <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          1. Zones et délais de livraison en Tunisie
        </h2>
        <p>
          Maison Fariha livre dans les 24 gouvernorats de Tunisie : Grand Tunis sous 24h, Sahel /
          Nord / Centre sous 24h à 48h, et Sud tunisien sous 48h à 72h ouvrables.
        </p>
        <p>
          La livraison est offerte automatiquement à partir de 180 DT d&apos;achat. En dessous de ce
          seuil, les frais varient entre 7 DT et 10 DT selon votre gouvernorat.
        </p>
      </section>

      <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          2. Échanges et retours
        </h2>
        <p>
          Vous disposez d&apos;un délai de 7 jours après réception pour demander un échange de taille
          ou de modèle, à condition que l&apos;article soit neuf, non porté, non lavé et muni de son
          étiquette d&apos;origine. Pour des raisons d&apos;hygiène, les burkinis essayés sans protection ne
          sont pas repris.
        </p>
        <p>
          Pour initier un échange, contactez notre service client sur WhatsApp au{" "}
          <strong className="text-[var(--text-primary)]">23 114 276</strong> (Lundi à Samedi, 10h –
          19h).
        </p>
      </section>
    </div>
  );
}
