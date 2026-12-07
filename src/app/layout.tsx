import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { TrackingPixels } from "@/components/TrackingPixels";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { env } from "@/lib/env";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Maison Fariha — Prêt-à-porter féminin en Tunisie",
    template: "%s | Maison Fariha",
  },
  description:
    "Découvrez Maison Fariha par Fariha Ben Rejeb : sets, vestes, pyjamas, burkinis et pièces d'importation. Paiement à la livraison partout en Tunisie.",
  openGraph: {
    type: "website",
    locale: "fr_TN",
    siteName: "Maison Fariha",
    title: "Maison Fariha — Prêt-à-porter féminin chic & minimaliste",
    description:
      "Nouvelle collection 2026. Sets, vestes, burkinis dès 59 DT. Livraison dans les 24 gouvernorats tunisiens.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${notoArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <WhatsAppFloatingButton />
        </StoreProvider>
        <TrackingPixels
          metaPixelId={env.NEXT_PUBLIC_META_PIXEL_ID}
          gaMeasurementId={env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
        />
      </body>
    </html>
  );
}
