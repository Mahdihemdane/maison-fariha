"use client";

import React, { useState } from "react";
import { Clock, Instagram, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/pricing";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok?: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus({ ok: false, text: data.error ?? "Erreur lors de l'envoi." });
        return;
      }
      setStatus({ ok: true, text: "Merci ! Votre message a bien été envoyé à notre équipe." });
      setName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({ ok: false, text: "Erreur réseau. Réessayez ou contactez-nous sur WhatsApp." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          Service Client
        </p>
        <h1 className="font-serif-display mt-1 text-3xl font-medium sm:text-4xl">
          Contactez Maison Fariha
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5" />
              <div>
                <p className="text-sm font-semibold">Téléphone & WhatsApp</p>
                <a href="tel:+21623114276" className="text-sm text-[var(--text-secondary)]">
                  23 114 276
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5" />
              <div>
                <p className="text-sm font-semibold">Horaires d&apos;ouverture</p>
                <p className="text-sm text-[var(--text-secondary)]">Lundi à Samedi : 10h – 19h</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Instagram className="mt-0.5 h-5 w-5" />
              <div>
                <p className="text-sm font-semibold">Réseaux sociaux</p>
                <p className="text-sm text-[var(--text-secondary)]">
                  Instagram : @maisonfariha · TikTok : @maisonfariha
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppLink("21623114276", "Bonjour Maison Fariha !")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Discuter sur WhatsApp
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom *"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Téléphone (8 chiffres) *"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email (optionnel)"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Objet *"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
          </div>

          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Votre message *"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
          />

          {status && (
            <p
              className={`rounded-xl px-4 py-3 text-sm ${
                status.ok
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                  : "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="rounded-full bg-neutral-950 px-8 py-3 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-950"
          >
            {sending ? "Envoi..." : "Envoyer le message"}
          </button>
        </form>
      </div>
    </div>
  );
}
