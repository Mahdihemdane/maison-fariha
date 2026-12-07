import { describe, expect, it } from "vitest";
import { createOrderSchema, tunisianPhoneSchema } from "../src/lib/schemas";
import { TUNISIA_GOVERNORATES } from "../src/lib/governorates";

describe("Validation des gouvernorats et téléphones tunisiens", () => {
  it("contient exactement les 24 gouvernorats de Tunisie", () => {
    expect(TUNISIA_GOVERNORATES).toHaveLength(24);
  });

  it("normalise un numéro tunisien valide avec préfixe +216", () => {
    const parsed = tunisianPhoneSchema.safeParse("+216 23 114 276");
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data).toBe("23114276");
    }
  });

  it("rejette un numéro invalide", () => {
    const parsed = tunisianPhoneSchema.safeParse("12345");
    expect(parsed.success).toBe(false);
  });

  it("valide une commande complète en paiement à la livraison", () => {
    const res = createOrderSchema.safeParse({
      customerName: "Amira Ben Salah",
      customerPhone: "23 114 276",
      governorate: "Tunis",
      city: "La Marsa",
      address: "10 Avenue Habib Bourguiba",
      paymentMethod: "COD",
      items: [
        {
          productId: "prod-1",
          variantSize: "M",
          variantColor: "Beige Sable",
          quantity: 1,
        },
      ],
    });
    expect(res.success).toBe(true);
  });
});
