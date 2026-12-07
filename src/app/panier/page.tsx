import type { Metadata } from "next";
import { getShippingZones, getStoreSettings } from "@/lib/store-service";
import { CartCheckoutClient } from "@/components/CartCheckoutClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panier & Commande",
  description: "Finalisez votre commande Maison Fariha sans création de compte, paiement à la livraison partout en Tunisie.",
};

export default async function PanierPage() {
  const [shippingZones, settings] = await Promise.all([
    getShippingZones(),
    getStoreSettings(),
  ]);

  return (
    <CartCheckoutClient
      shippingZones={shippingZones}
      freeShippingThresholdTnd={settings.freeShippingThresholdTnd}
      konnectEnabled={settings.konnectEnabled}
      flouciEnabled={settings.flouciEnabled}
    />
  );
}
