"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/pricing";

export function WhatsAppFloatingButton() {
  const link = buildWhatsAppLink(
    "21623114276",
    "Bonjour Maison Fariha ! J'ai une question concernant un article."
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter Maison Fariha sur WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp · 23 114 276</span>
    </a>
  );
}
