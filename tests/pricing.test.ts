import { describe, expect, it } from "vitest";
import {
  buildOrdersCsv,
  buildWhatsAppLink,
  calculateOrderTotals,
  calculatePromoDiscount,
  formatTnd,
} from "../src/lib/pricing";

describe("formatTnd", () => {
  it("formate un montant en dinar tunisien sans décimales par défaut", () => {
    expect(formatTnd(59)).toBe("59 DT");
  });

  it("formate un montant avec décimales françaises si demandé", () => {
    expect(formatTnd(59.5, true)).toBe("59,50 DT");
  });
});

describe("calculatePromoDiscount", () => {
  it("applique correctement une réduction en pourcentage", () => {
    const res = calculatePromoDiscount(100, {
      type: "PERCENT",
      value: 10,
      minOrderTnd: 80,
      isActive: true,
      usageCount: 0,
      maxUses: 100,
      expiresAt: null,
    });
    expect(res.valid).toBe(true);
    expect(res.discountTnd).toBe(10);
  });

  it("refuse un code promo si le minimum de commande n'est pas atteint", () => {
    const res = calculatePromoDiscount(59, {
      type: "FIXED",
      value: 15,
      minOrderTnd: 120,
      isActive: true,
      usageCount: 0,
      maxUses: 100,
      expiresAt: null,
    });
    expect(res.valid).toBe(false);
    expect(res.discountTnd).toBe(0);
  });

  it("refuse un code promo expiré", () => {
    const res = calculatePromoDiscount(150, {
      type: "FIXED",
      value: 20,
      minOrderTnd: null,
      isActive: true,
      usageCount: 0,
      maxUses: null,
      expiresAt: new Date("2020-01-01T00:00:00Z"),
    });
    expect(res.valid).toBe(false);
  });
});

describe("calculateOrderTotals", () => {
  it("facture la livraison en dessous du seuil gratuit", () => {
    const totals = calculateOrderTotals({
      subtotalTnd: 115,
      discountTnd: 0,
      zoneFeeTnd: 7,
      freeShippingThresholdTnd: 180,
    });
    expect(totals.freeShippingApplied).toBe(false);
    expect(totals.shippingFeeTnd).toBe(7);
    expect(totals.totalTnd).toBe(122);
  });

  it("offre la livraison dès que le montant après remise atteint le seuil", () => {
    const totals = calculateOrderTotals({
      subtotalTnd: 200,
      discountTnd: 20,
      zoneFeeTnd: 8,
      freeShippingThresholdTnd: 180,
    });
    expect(totals.freeShippingApplied).toBe(true);
    expect(totals.shippingFeeTnd).toBe(0);
    expect(totals.totalTnd).toBe(180);
  });
});

describe("buildWhatsAppLink & buildOrdersCsv", () => {
  it("construit un lien WhatsApp valide pour la Tunisie", () => {
    const link = buildWhatsAppLink("+216 23 114 276", "Bonjour");
    expect(link).toBe("https://wa.me/21623114276?text=Bonjour");
  });

  it("génère un CSV avec en-têtes et lignes formatées", () => {
    const csv = buildOrdersCsv([
      {
        orderNumber: "MF-2026-0001",
        createdAt: new Date("2026-06-01T10:00:00Z"),
        customerName: "Sarra Ben Ali",
        customerPhone: "55123456",
        governorate: "Tunis",
        city: "La Marsa",
        status: "CONFIRMED",
        paymentMethod: "COD",
        totalTnd: 66,
      },
    ]);
    expect(csv).toContain("Numero;Date;Cliente");
    expect(csv).toContain('"MF-2026-0001"');
    expect(csv).toContain("66.00");
  });
});
