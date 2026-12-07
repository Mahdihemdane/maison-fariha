export interface PromoEvaluationInput {
  type: "PERCENT" | "FIXED";
  value: number;
  minOrderTnd: number | null;
  isActive: boolean;
  usageCount: number;
  maxUses: number | null;
  expiresAt: Date | null;
}

export interface OrderPricingResult {
  subtotalTnd: number;
  discountTnd: number;
  shippingFeeTnd: number;
  totalTnd: number;
  freeShippingApplied: boolean;
}

/**
 * Formate un montant en Dinar tunisien (ex. "59,00 DT" ou "59 DT").
 */
export function formatTnd(amount: number, showDecimals = false): string {
  const fixed = showDecimals ? amount.toFixed(2).replace(".", ",") : Math.round(amount).toString();
  return `${fixed} DT`;
}

/**
 * Calcule la remise d'un code promo si les conditions sont remplies.
 */
export function calculatePromoDiscount(
  subtotalTnd: number,
  promo: PromoEvaluationInput | null,
  now: Date = new Date()
): { valid: boolean; discountTnd: number; reason?: string } {
  if (!promo) {
    return { valid: false, discountTnd: 0, reason: "Code promo introuvable." };
  }
  if (!promo.isActive) {
    return { valid: false, discountTnd: 0, reason: "Ce code promo n'est plus actif." };
  }
  if (promo.expiresAt && promo.expiresAt.getTime() < now.getTime()) {
    return { valid: false, discountTnd: 0, reason: "Ce code promo a expiré." };
  }
  if (promo.maxUses !== null && promo.usageCount >= promo.maxUses) {
    return { valid: false, discountTnd: 0, reason: "Ce code promo a atteint sa limite d'utilisation." };
  }
  if (promo.minOrderTnd !== null && subtotalTnd < promo.minOrderTnd) {
    return {
      valid: false,
      discountTnd: 0,
      reason: `Montant minimum requis : ${formatTnd(promo.minOrderTnd)}.`,
    };
  }

  const rawDiscount =
    promo.type === "PERCENT" ? (subtotalTnd * promo.value) / 100 : promo.value;
  const discountTnd = Math.min(subtotalTnd, Math.round(rawDiscount * 100) / 100);
  return { valid: true, discountTnd };
}

/**
 * Calcule le récapitulatif complet d'une commande (sous-total, remise, livraison, total).
 */
export function calculateOrderTotals(params: {
  subtotalTnd: number;
  discountTnd: number;
  zoneFeeTnd: number;
  freeShippingThresholdTnd: number;
}): OrderPricingResult {
  const subtotal = Math.max(0, Math.round(params.subtotalTnd * 100) / 100);
  const discount = Math.min(subtotal, Math.max(0, Math.round(params.discountTnd * 100) / 100));
  const afterDiscount = subtotal - discount;
  const freeShippingApplied = afterDiscount >= params.freeShippingThresholdTnd;
  const shippingFeeTnd = freeShippingApplied ? 0 : Math.max(0, params.zoneFeeTnd);
  const totalTnd = Math.round((afterDiscount + shippingFeeTnd) * 100) / 100;

  return {
    subtotalTnd: subtotal,
    discountTnd: discount,
    shippingFeeTnd,
    totalTnd,
    freeShippingApplied,
  };
}

/**
 * Génère un lien WhatsApp pré-rempli pour commander un produit ou confirmer une commande.
 */
export function buildWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère un export CSV propre des commandes pour le back-office.
 */
export function buildOrdersCsv(
  orders: Array<{
    orderNumber: string;
    createdAt: Date;
    customerName: string;
    customerPhone: string;
    governorate: string;
    city: string;
    status: string;
    paymentMethod: string;
    totalTnd: number;
  }>
): string {
  const header = [
    "Numero",
    "Date",
    "Cliente",
    "Telephone",
    "Gouvernorat",
    "Ville",
    "Statut",
    "Paiement",
    "Total_TND",
  ].join(";");

  const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;

  const rows = orders.map((o) =>
    [
      escapeCsv(o.orderNumber),
      escapeCsv(o.createdAt.toISOString().slice(0, 10)),
      escapeCsv(o.customerName),
      escapeCsv(o.customerPhone),
      escapeCsv(o.governorate),
      escapeCsv(o.city),
      escapeCsv(o.status),
      escapeCsv(o.paymentMethod),
      o.totalTnd.toFixed(2),
    ].join(";")
  );

  return [header, ...rows].join("\n");
}
