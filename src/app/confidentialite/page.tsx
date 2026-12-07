import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Protection des données personnelles des clientes de Maison Fariha.",
};

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif-display text-3xl font-medium sm:text-4xl">
        Politique de confidentialité
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
        <p>
          Maison Fariha collecte uniquement les informations strictement nécessaires au traitement et
          à la livraison de vos commandes (nom, numéro de téléphone, gouvernorat, ville et adresse).
        </p>
        <p>
          Aucune création de compte n&apos;est obligatoire pour commander. Vos coordonnées ne sont jamais
          vendues ni cédées à des tiers commerciaux.
        </p>
        <p>
          Pour toute demande de modification ou de suppression de vos données, contactez-nous au{" "}
          <strong className="text-[var(--text-primary)]">23 114 276</strong>.
        </p>
      </div>
    </div>
  );
}
