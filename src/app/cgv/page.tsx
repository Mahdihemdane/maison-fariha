import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description: "Conditions générales de vente de la boutique en ligne Maison Fariha.",
};

export default function CgvPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif-display text-3xl font-medium sm:text-4xl">
        Conditions Générales de Vente (CGV)
      </h1>
      <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
        <p>
          Les présentes conditions régissent les ventes effectuées sur le site officiel de{" "}
          <strong className="text-[var(--text-primary)]">Maison Fariha</strong> (fondatrice : Fariha
          Ben Rejeb) sur l&apos;ensemble du territoire tunisien.
        </p>
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Prix et devise</h2>
        <p>
          Tous les prix sont affichés en Dinars Tunisiens (TND / DT), toutes taxes comprises, hors
          frais de livraison indiqués avant la validation finale de la commande.
        </p>
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          Commandes et paiement
        </h2>
        <p>
          Le paiement s&apos;effectue par défaut à la livraison en espèces (Cash on Delivery). Toute
          commande passée en ligne est confirmée par téléphone ou WhatsApp avant expédition.
        </p>
      </div>
    </div>
  );
}
