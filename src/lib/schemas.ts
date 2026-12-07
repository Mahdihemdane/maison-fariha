import { z } from "zod";
import { GOVERNORATE_NAMES } from "./governorates";

/**
 * Validation d'un numéro de téléphone tunisien (8 chiffres, accepte espaces ou +216).
 */
export const tunisianPhoneSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/[\s\-().]/g, "").replace(/^(\+216|00216)/, ""))
  .refine((val) => /^[24579]\d{7}$/.test(val), {
    message: "Veuillez saisir un numéro tunisien valide à 8 chiffres (ex. 23 114 276).",
  });

export const orderItemInputSchema = z.object({
  productId: z.string().min(1),
  variantSize: z.string().min(1),
  variantColor: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(3, "Veuillez saisir votre nom complet.").max(100),
  customerPhone: tunisianPhoneSchema,
  governorate: z.string().refine((g) => GOVERNORATE_NAMES.includes(g), {
    message: "Veuillez sélectionner un gouvernorat valide.",
  }),
  city: z.string().trim().min(2, "Veuillez saisir votre ville ou délégation.").max(80),
  address: z.string().trim().min(5, "Veuillez saisir votre adresse complète.").max(250),
  note: z.string().trim().max(300).optional().default(""),
  promoCode: z.string().trim().max(30).optional().default(""),
  paymentMethod: z.enum(["COD", "KONNECT", "FLOUCI"]).default("COD"),
  items: z.array(orderItemInputSchema).min(1, "Votre panier est vide."),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const validatePromoSchema = z.object({
  code: z.string().trim().min(2).max(30),
  subtotalTnd: z.number().min(0),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Nom requis.").max(100),
  phone: tunisianPhoneSchema,
  email: z.string().trim().email("Email invalide.").optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Objet requis.").max(120),
  message: z.string().trim().min(10, "Message trop court (10 caractères min.).").max(1500),
});

export const adminProductSchema = z.object({
  nameFr: z.string().trim().min(2).max(120),
  nameAr: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  descriptionFr: z.string().trim().min(10).max(2000),
  descriptionAr: z.string().trim().min(2).max(2000),
  priceTnd: z.number().positive().max(5000),
  compareAtPriceTnd: z.number().positive().max(5000).nullable().optional(),
  categoryId: z.string().min(1),
  images: z.array(z.string().min(1)).min(1),
  videoUrl: z.string().trim().nullable().optional(),
  isNew: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  variants: z
    .array(
      z.object({
        size: z.string().min(1),
        colorName: z.string().min(1),
        colorHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        stock: z.number().int().min(0),
        sku: z.string().optional(),
      })
    )
    .min(1),
});

export const adminOrderStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"]),
});

export const adminPromoSchema = z.object({
  code: z.string().trim().min(2).max(30).transform((c) => c.toUpperCase()),
  type: z.enum(["PERCENT", "FIXED"]),
  value: z.number().positive(),
  minOrderTnd: z.number().min(0).nullable().optional(),
  maxUses: z.number().int().positive().nullable().optional(),
  isActive: z.boolean().default(true),
});

export const adminShippingUpdateSchema = z.object({
  governorate: z.string().min(1),
  feeTnd: z.number().min(0).max(100),
  estimatedDays: z.string().min(1).max(30),
  isActive: z.boolean(),
});

export const adminCategorySchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  nameFr: z.string().trim().min(2).max(100),
  nameAr: z.string().trim().min(2).max(100),
  descriptionFr: z.string().trim().min(2).max(500),
  image: z.string().trim().min(1),
  sortOrder: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(true),
});
