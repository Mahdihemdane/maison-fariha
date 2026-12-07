"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Trash2 } from "lucide-react";
import { useStore } from "./StoreProvider";
import { calculateOrderTotals, formatTnd } from "@/lib/pricing";

interface ShippingZoneOption {
  governorate: string;
  zoneName: string;
  feeTnd: number;
  estimatedDays: string;
}

interface CartCheckoutClientProps {
  shippingZones: ShippingZoneOption[];
  freeShippingThresholdTnd: number;
  konnectEnabled: boolean;
  flouciEnabled: boolean;
}

interface CreatedOrderResponse {
  order: {
    orderNumber: string;
    totalTnd: number;
    governorate: string;
    city: string;
  };
  whatsappUrl: string;
}

export function CartCheckoutClient({
  shippingZones,
  freeShippingThresholdTnd,
  konnectEnabled,
  flouciEnabled,
}: CartCheckoutClientProps) {
  const {
    dict,
    cart,
    cartSubtotalTnd,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [governorate, setGovernorate] = useState(shippingZones[0]?.governorate ?? "Tunis");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "KONNECT" | "FLOUCI">("COD");

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountTnd: number } | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<CreatedOrderResponse | null>(null);

  const selectedZone = useMemo(
    () => shippingZones.find((z) => z.governorate === governorate) ?? shippingZones[0],
    [shippingZones, governorate]
  );

  const totals = useMemo(
    () =>
      calculateOrderTotals({
        subtotalTnd: cartSubtotalTnd,
        discountTnd: appliedPromo?.discountTnd ?? 0,
        zoneFeeTnd: selectedZone?.feeTnd ?? 8,
        freeShippingThresholdTnd,
      }),
    [cartSubtotalTnd, appliedPromo, selectedZone, freeShippingThresholdTnd]
  );

  const handleApplyPromo = async () => {
    setPromoMessage(null);
    if (!promoInput.trim()) return;
    try {
      const res = await fetch("/api/promo/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoInput.trim(), subtotalTnd: cartSubtotalTnd }),
      });
      const data = (await res.json()) as {
        valid?: boolean;
        code?: string;
        discountTnd?: number;
        error?: string;
      };
      if (!res.ok || !data.valid || !data.code) {
        setAppliedPromo(null);
        setPromoMessage(data.error ?? "Code promo invalide.");
        return;
      }
      setAppliedPromo({ code: data.code, discountTnd: data.discountTnd ?? 0 });
      setPromoMessage(`Code ${data.code} appliqué (-${formatTnd(data.discountTnd ?? 0)})`);
    } catch {
      setPromoMessage("Impossible de vérifier ce code promo.");
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          governorate,
          city,
          address,
          note,
          promoCode: appliedPromo?.code ?? "",
          paymentMethod,
          items: cart.map((item) => ({
            productId: item.productId,
            variantSize: item.variantSize,
            variantColor: item.variantColor,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await res.json()) as CreatedOrderResponse & { error?: string };
      if (!res.ok) {
        setFormError(data.error ?? "Veuillez vérifier les informations saisies.");
        return;
      }

      setConfirmedOrder(data);
      clearCart();
    } catch {
      setFormError("Erreur réseau lors de l'envoi de votre commande.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 sm:p-12">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="font-serif-display mt-4 text-3xl font-medium">
            Merci pour votre commande !
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Numéro de commande :{" "}
            <strong className="text-[var(--text-primary)]">{confirmedOrder.order.orderNumber}</strong>
          </p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Livraison prévue à {confirmedOrder.order.city} ({confirmedOrder.order.governorate}) — Total :{" "}
            <strong className="text-[var(--text-primary)]">
              {formatTnd(confirmedOrder.order.totalTnd)}
            </strong>
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Confirmer via WhatsApp
            </a>
            <Link
              href="/boutique"
              className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border-subtle)] px-6 py-3.5 text-sm font-medium sm:w-auto"
            >
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-12">
          <h1 className="font-serif-display text-3xl font-medium">Votre panier est vide</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Découvrez nos nouveautés et nos best-sellers pour commencer votre commande.
          </p>
          <Link
            href="/boutique"
            className="mt-6 inline-block rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
          >
            Aller à la boutique
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif-display text-3xl font-medium">{dict.checkout.title}</h1>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">{dict.checkout.subtitle}</p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Formulaire Checkout */}
        <form
          onSubmit={handleSubmitOrder}
          className="space-y-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {dict.checkout.fullName} *
              </label>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex. Amira Ben Salah"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {dict.checkout.phone} *
              </label>
              <input
                required
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Ex. 23 114 276"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {dict.checkout.governorate} *
              </label>
              <select
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
              >
                {shippingZones.map((zone) => (
                  <option key={zone.governorate} value={zone.governorate}>
                    {zone.governorate} ({formatTnd(zone.feeTnd)} · {zone.estimatedDays})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {dict.checkout.city} *
              </label>
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex. La Marsa, Hammamet, Sousse..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {dict.checkout.address} *
            </label>
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rue, numéro, résidence ou repère..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {dict.checkout.note}
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Horaire souhaité, précision..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
            />
          </div>

          {/* Mode de paiement */}
          <div className="space-y-3 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {dict.checkout.paymentMethod}
            </p>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-neutral-950 bg-[var(--bg-page)] p-4 dark:border-neutral-100">
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
                className="mt-1"
              />
              <div>
                <p className="text-sm font-semibold">{dict.checkout.codLabel}</p>
                <p className="text-xs text-[var(--text-secondary)]">{dict.checkout.codDesc}</p>
              </div>
            </label>

            {konnectEnabled && (
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--border-subtle)] p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "KONNECT"}
                  onChange={() => setPaymentMethod("KONNECT")}
                  className="mt-1"
                />
                <div>
                  <p className="text-sm font-semibold">Paiement en ligne Konnect</p>
                  <p className="text-xs text-[var(--text-secondary)]">Carte bancaire tunisienne / e-Dinar</p>
                </div>
              </label>
            )}

            {flouciEnabled && (
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--border-subtle)] p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "FLOUCI"}
                  onChange={() => setPaymentMethod("FLOUCI")}
                  className="mt-1"
                />
                <div>
                  <p className="text-sm font-semibold">Paiement mobile Flouci</p>
                  <p className="text-xs text-[var(--text-secondary)]">Portefeuille mobile Flouci</p>
                </div>
              </label>
            )}
          </div>

          {formError && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-neutral-950 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950"
          >
            {submitting
              ? "Validation en cours..."
              : `${dict.checkout.submitOrder} · ${formatTnd(totals.totalTnd)}`}
          </button>
        </form>

        {/* Récapitulatif Panier */}
        <div className="space-y-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-5 lg:self-start">
          <h2 className="font-serif-display text-xl font-medium">Votre panier ({cart.length})</h2>

          <div className="divide-y divide-[var(--border-subtle)]">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantSize}-${item.variantColor}`}
                className="flex items-center justify-between gap-3 py-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.nameFr}
                    className="h-16 w-13 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium">{item.nameFr}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.variantSize} · {item.variantColor}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.variantSize,
                            item.variantColor,
                            item.quantity - 1
                          )
                        }
                        className="h-6 w-6 rounded-full border border-[var(--border-subtle)] text-xs"
                      >
                        −
                      </button>
                      <span className="text-xs font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.variantSize,
                            item.variantColor,
                            item.quantity + 1
                          )
                        }
                        className="h-6 w-6 rounded-full border border-[var(--border-subtle)] text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-sm font-semibold">
                    {formatTnd(item.priceTnd * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.productId, item.variantSize, item.variantColor)
                    }
                    aria-label="Retirer l'article"
                    className="text-[var(--text-secondary)] hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Code promo */}
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex gap-2">
              <input
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={`${dict.checkout.promoCode} (ex. FARIHA10)`}
                className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-sm uppercase outline-none"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="rounded-full border border-neutral-950 px-4 py-2 text-xs font-semibold dark:border-neutral-100"
              >
                {dict.checkout.applyPromo}
              </button>
            </div>
            {promoMessage && (
              <p className="text-xs text-[var(--text-secondary)]">{promoMessage}</p>
            )}
          </div>

          {/* Totaux */}
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">{dict.checkout.subtotal}</span>
              <span>{formatTnd(totals.subtotalTnd)}</span>
            </div>
            {totals.discountTnd > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>{dict.checkout.discount}</span>
                <span>−{formatTnd(totals.discountTnd)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">
                {dict.checkout.shipping} ({governorate})
              </span>
              <span>
                {totals.freeShippingApplied
                  ? dict.checkout.freeShipping
                  : formatTnd(totals.shippingFeeTnd)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base font-bold">
              <span>{dict.checkout.total}</span>
              <span>{formatTnd(totals.totalTnd)}</span>
            </div>
            {!totals.freeShippingApplied && (
              <p className="text-xs text-[var(--text-secondary)]">
                Livraison gratuite dès {formatTnd(freeShippingThresholdTnd)} d&apos;achat.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
