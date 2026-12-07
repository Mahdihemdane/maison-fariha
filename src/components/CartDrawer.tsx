"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { formatTnd } from "@/lib/pricing";

const FREE_SHIPPING_THRESHOLD = 180;

/**
 * Tiroir latéral du panier avec barre de progression vers la livraison gratuite.
 */
export function CartDrawer() {
  const {
    locale,
    cart,
    cartSubtotalTnd,
    isCartDrawerOpen,
    closeCartDrawer,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotalTnd);
  const progressPercent = Math.min(100, (cartSubtotalTnd / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeCartDrawer}
        aria-hidden="true"
      />

      <aside
        aria-label="Panier rapide"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[var(--bg-card)] shadow-2xl"
      >
        {/* En-tête */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="font-serif-display text-xl font-medium">
              {locale === "ar" ? "سلة التسوق" : "Votre Panier"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Fermer le panier"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--bg-muted)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Barre de progression Livraison Gratuite */}
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-3.5">
          <div className="flex items-center gap-2 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
            {remainingForFreeShipping === 0 ? (
              <span className="text-emerald-700 dark:text-emerald-400">
                Félicitations ! Votre livraison en Tunisie est offerte.
              </span>
            ) : (
              <span>
                Plus que <strong>{formatTnd(remainingForFreeShipping)}</strong> pour débloquer la{" "}
                <strong>livraison gratuite</strong>
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C5A47E] to-[#121110] transition-all duration-500 dark:to-[#F6F1EA]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Liste des articles */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-[var(--text-secondary)] opacity-40" />
              <p className="mt-3 text-sm font-medium">Votre panier est vide</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Ajoutez vos coups de cœur pour commander en 1 minute.
              </p>
              <Link
                href="/boutique"
                onClick={closeCartDrawer}
                className="mt-5 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-950"
              >
                Découvrir la boutique
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantSize}-${item.variantColor}`}
                  className="flex gap-4 py-4"
                >
                  <img
                    src={item.image}
                    alt={item.nameFr}
                    className="h-20 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/produit/${item.slug}`}
                          onClick={closeCartDrawer}
                          className="text-sm font-medium hover:underline"
                        >
                          {locale === "ar" ? item.nameAr : item.nameFr}
                        </Link>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {item.variantSize} · {item.variantColor}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.variantSize, item.variantColor)
                        }
                        aria-label="Supprimer"
                        className="text-[var(--text-secondary)] hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)]">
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
                          className="px-2.5 py-0.5 text-xs"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-semibold">{item.quantity}</span>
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
                          className="px-2.5 py-0.5 text-xs"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatTnd(item.priceTnd * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pied du panier */}
        {cart.length > 0 && (
          <div className="space-y-4 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">Sous-total</span>
              <span className="text-base font-bold">{formatTnd(cartSubtotalTnd)}</span>
            </div>
            <Link
              href="/panier"
              onClick={closeCartDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950"
            >
              Commander maintenant
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
