import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).default("file:./dev.db"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().min(8).default("21623114276"),
  NEXT_PUBLIC_META_PIXEL_ID: z.string().optional().default(""),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional().default(""),
  ADMIN_ACCESS_KEY: z.string().min(6).default("fariha-admin-2026"),
  ORDER_NOTIFICATION_EMAIL: z.string().email().default("commandes@maisonfariha.tn"),
  RESEND_API_KEY: z.string().optional().default(""),
  KONNECT_API_KEY: z.string().optional().default(""),
  KONNECT_WALLET_ID: z.string().optional().default(""),
  FLOUCI_APP_TOKEN: z.string().optional().default(""),
  FLOUCI_APP_SECRET: z.string().optional().default(""),
});

/**
 * Configuration d'environnement validée par Zod.
 */
export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  ADMIN_ACCESS_KEY: process.env.ADMIN_ACCESS_KEY,
  ORDER_NOTIFICATION_EMAIL: process.env.ORDER_NOTIFICATION_EMAIL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  KONNECT_API_KEY: process.env.KONNECT_API_KEY,
  KONNECT_WALLET_ID: process.env.KONNECT_WALLET_ID,
  FLOUCI_APP_TOKEN: process.env.FLOUCI_APP_TOKEN,
  FLOUCI_APP_SECRET: process.env.FLOUCI_APP_SECRET,
});
