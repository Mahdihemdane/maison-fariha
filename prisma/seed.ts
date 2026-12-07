import { PrismaClient } from "@prisma/client";
import { TUNISIA_GOVERNORATES } from "../src/lib/governorates.ts";

const prisma = new PrismaClient();

const CATEGORIES = [
  {
    slug: "sets",
    nameFr: "Sets & Survêtements",
    nameAr: "أطقم وملابس مريحة",
    descriptionFr: "Sets coordonnés chic et survêtements coupe large signés Maison Fariha.",
    image: "/images/categories/sets.svg",
    sortOrder: 1,
    isFeatured: true,
  },
  {
    slug: "vestes",
    nameFr: "Vestes",
    nameAr: "سترات وجاكيتات",
    descriptionFr: "Blazers structurés, trenchs fluides et vestes de mi-saison.",
    image: "/images/categories/vestes.svg",
    sortOrder: 2,
    isFeatured: true,
  },
  {
    slug: "burkinis",
    nameFr: "Burkinis",
    nameAr: "بوركيني",
    descriptionFr: "Burkinis 3 pièces modernes, légers et résistants au chlore.",
    image: "/images/categories/burkinis.svg",
    sortOrder: 3,
    isFeatured: true,
  },
  {
    slug: "pyjamas",
    nameFr: "Pyjamas",
    nameAr: "بيجامات",
    descriptionFr: "Pyjamas doux en coton et satin pour vos moments de détente.",
    image: "/images/categories/pyjamas.svg",
    sortOrder: 4,
    isFeatured: true,
  },
  {
    slug: "importation",
    nameFr: "Importation",
    nameAr: "تشكيلة مستوردة",
    descriptionFr: "Pièces d'importation sélectionnées en série limitée.",
    image: "/images/categories/importation.svg",
    sortOrder: 5,
    isFeatured: true,
  },
  {
    slug: "nouveautes",
    nameFr: "Nouveautés",
    nameAr: "وصلنا حديثاً",
    descriptionFr: "Les dernières arrivées de la semaine chez Maison Fariha.",
    image: "/images/categories/nouveautes.svg",
    sortOrder: 6,
    isFeatured: true,
  },
];

interface SeedProduct {
  slug: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  priceTnd: number;
  compareAtPriceTnd: number | null;
  categorySlug: string;
  images: string[];
  videoUrl?: string;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  variants: Array<{
    size: string;
    colorName: string;
    colorHex: string;
    stock: number;
    sku: string;
  }>;
}

const PRODUCTS: SeedProduct[] = [
  {
    slug: "burkini-3-pieces-marbre",
    nameFr: "Burkini 3 Pièces Marbré",
    nameAr: "بوركيني 3 قطع رخامي",
    descriptionFr:
      "Notre best-seller d'été : burkini 3 pièces (haut manches longues avec plastron noir structuré, pantalon fluide et bonnet assorti). Tissu technique à séchage rapide, opaque et ultra-confortable.",
    descriptionAr:
      "بوركيني 3 قطع بتصميم عصري سريع الجفاف ومريح جداً للسباحة.",
    priceTnd: 59,
    compareAtPriceTnd: 79,
    categorySlug: "burkinis",
    images: ["/images/products/burkini-marbre.svg", "/images/products/burkini-noir.svg"],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Gris Marbré & Noir", colorHex: "#6B7280", stock: 8, sku: "MF-BRK-S-GM" },
      { size: "M", colorName: "Gris Marbré & Noir", colorHex: "#6B7280", stock: 12, sku: "MF-BRK-M-GM" },
      { size: "L", colorName: "Gris Marbré & Noir", colorHex: "#6B7280", stock: 10, sku: "MF-BRK-L-GM" },
      { size: "XL", colorName: "Gris Marbré & Noir", colorHex: "#6B7280", stock: 6, sku: "MF-BRK-XL-GM" },
    ],
  },
  {
    slug: "set-lina-capuche-zippe",
    nameFr: "Set Lina Capuche & Pantalon Large",
    nameAr: "طقم لينا بسحاب وبنطلون واسع",
    descriptionFr:
      "L'incontournable Set Lina vu sur @maisonfariha : sweat zippé à capuche coupe légèrement raccourcie et pantalon palazzo taille haute avec cordon. Molleton doux de qualité supérieure.",
    descriptionAr:
      "طقم لينا الشهير المكون من سويت شيرت بسحاب وبنطلون واسع مريح.",
    priceTnd: 115,
    compareAtPriceTnd: 135,
    categorySlug: "sets",
    images: ["/images/products/set-lina-bleu.svg", "/images/products/set-lina-chocolat.svg"],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Bleu Ardoise", colorHex: "#5B6C82", stock: 6, sku: "MF-LINA-S-BL" },
      { size: "M", colorName: "Bleu Ardoise", colorHex: "#5B6C82", stock: 9, sku: "MF-LINA-M-BL" },
      { size: "L", colorName: "Bleu Ardoise", colorHex: "#5B6C82", stock: 5, sku: "MF-LINA-L-BL" },
      { size: "S", colorName: "Chocolat", colorHex: "#3E2C27", stock: 7, sku: "MF-LINA-S-CH" },
      { size: "M", colorName: "Chocolat", colorHex: "#3E2C27", stock: 11, sku: "MF-LINA-M-CH" },
      { size: "L", colorName: "Chocolat", colorHex: "#3E2C27", stock: 4, sku: "MF-LINA-L-CH" },
    ],
  },
  {
    slug: "set-celine-long-beige",
    nameFr: "Set Céline Tunique & Pantalon Fluide",
    nameAr: "طقم سيلين طويل وأنيق",
    descriptionFr:
      "Ensemble deux pièces fluide et modeste composé d'une tunique longue fendue sur les côtés et d'un pantalon droit à taille élastiquée. Idéal du bureau aux sorties du week-end.",
    descriptionAr:
      "طقم سيلين من قطعتين بقصة طويلة ومحتشمة مناسب لكل الأوقات.",
    priceTnd: 129,
    compareAtPriceTnd: null,
    categorySlug: "sets",
    images: ["/images/products/set-celine.svg"],
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 5, sku: "MF-CEL-S-BG" },
      { size: "M", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 8, sku: "MF-CEL-M-BG" },
      { size: "L", colorName: "Beige Sable", colorHex: "#D6C5B3", stock: 7, sku: "MF-CEL-L-BG" },
      { size: "M", colorName: "Noir Ébène", colorHex: "#18181B", stock: 6, sku: "MF-CEL-M-NR" },
    ],
  },
  {
    slug: "veste-blazer-fariha-noir",
    nameFr: "Veste Blazer Structurée Fariha",
    nameAr: "جاكيت بليزر فريحة أسود",
    descriptionFr:
      "Blazer droit intemporel avec épaulettes légères, doublure satinée et boutons minimalistes ton sur ton. Coupe étudiée pour élancer la silhouette.",
    descriptionAr:
      "بليزر أسود كلاسيكي بقصة أنيقة وبطانة ناعمة.",
    priceTnd: 149,
    compareAtPriceTnd: 175,
    categorySlug: "vestes",
    images: ["/images/products/veste-blazer.svg"],
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Noir", colorHex: "#141414", stock: 4, sku: "MF-BLZ-S-NR" },
      { size: "M", colorName: "Noir", colorHex: "#141414", stock: 7, sku: "MF-BLZ-M-NR" },
      { size: "L", colorName: "Noir", colorHex: "#141414", stock: 5, sku: "MF-BLZ-L-NR" },
      { size: "M", colorName: "Crème", colorHex: "#F3EDE2", stock: 6, sku: "MF-BLZ-M-CR" },
    ],
  },
  {
    slug: "trench-fluide-camel",
    nameFr: "Veste Trench Mi-Longue Camel",
    nameAr: "ترانش متوسط الطول كاميل",
    descriptionFr:
      "Trench fluide ceinturé à la taille avec revers classiques et poches passepoilées. La pièce maîtresse de votre dressing de mi-saison.",
    descriptionAr:
      "معطف ترانش أنيق بحزام خصر مناسب لفصلي الخريف والربيع.",
    priceTnd: 165,
    compareAtPriceTnd: null,
    categorySlug: "vestes",
    images: ["/images/products/veste-trench.svg"],
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Camel", colorHex: "#B68D65", stock: 3, sku: "MF-TRN-S-CM" },
      { size: "M", colorName: "Camel", colorHex: "#B68D65", stock: 6, sku: "MF-TRN-M-CM" },
      { size: "L", colorName: "Camel", colorHex: "#B68D65", stock: 4, sku: "MF-TRN-L-CM" },
    ],
  },
  {
    slug: "pyjama-lab-coton-doux",
    nameFr: "Pyjama Lab Coton Doux Imprimé",
    nameAr: "بيجاما قطن ناعم مطبوعة",
    descriptionFr:
      "Pyjama 2 pièces en coton respirant ultra-doux avec haut boutonné passepoilé et pantalon fluide. Confort absolu toute l'année.",
    descriptionAr:
      "بيجاما قطنية من قطعتين مريحة وناعمة على البشرة.",
    priceTnd: 68,
    compareAtPriceTnd: 85,
    categorySlug: "pyjamas",
    images: ["/images/products/pyjama-coton.svg"],
    isNew: true,
    isBestSeller: true,
    isFeatured: false,
    variants: [
      { size: "S", colorName: "Beige Vanille", colorHex: "#EFE6D5", stock: 10, sku: "MF-PYJ-S-VN" },
      { size: "M", colorName: "Beige Vanille", colorHex: "#EFE6D5", stock: 14, sku: "MF-PYJ-M-VN" },
      { size: "L", colorName: "Beige Vanille", colorHex: "#EFE6D5", stock: 9, sku: "MF-PYJ-L-VN" },
      { size: "XL", colorName: "Beige Vanille", colorHex: "#EFE6D5", stock: 5, sku: "MF-PYJ-XL-VN" },
    ],
  },
  {
    slug: "pyjama-satin-champagne",
    nameFr: "Pyjama Satin Glacé Champagne",
    nameAr: "بيجاما ساتان شامبانيا",
    descriptionFr:
      "Ensemble pyjama en satin fluide toucher soie, col tailleur élégant et finitions contrastantes noires.",
    descriptionAr:
      "طقم بيجاما من الساتان الفاخر بلون شامبانيا أنيق.",
    priceTnd: 79,
    compareAtPriceTnd: null,
    categorySlug: "pyjamas",
    images: ["/images/products/pyjama-satin.svg"],
    isNew: false,
    isBestSeller: false,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Champagne", colorHex: "#E8DCCB", stock: 6, sku: "MF-SAT-S-CH" },
      { size: "M", colorName: "Champagne", colorHex: "#E8DCCB", stock: 8, sku: "MF-SAT-M-CH" },
      { size: "L", colorName: "Noir Satiné", colorHex: "#1F1F23", stock: 7, sku: "MF-SAT-L-NR" },
    ],
  },
  {
    slug: "veste-bomber-importation",
    nameFr: "Veste Bomber Daim Importation",
    nameAr: "جاكيت بومبر مستوردة",
    descriptionFr:
      "Pièce d'importation en suédine douce doublée, coupe moderne légèrement oversize et finitions dorées discrètes.",
    descriptionAr:
      "جاكيت مستوردة بتصميم عصري وخامة ناعمة عالية الجودة.",
    priceTnd: 159,
    compareAtPriceTnd: 189,
    categorySlug: "importation",
    images: ["/images/products/import-bomber.svg"],
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Moka", colorHex: "#5C473B", stock: 4, sku: "MF-IMP-S-MK" },
      { size: "M", colorName: "Moka", colorHex: "#5C473B", stock: 5, sku: "MF-IMP-M-MK" },
      { size: "L", colorName: "Moka", colorHex: "#5C473B", stock: 3, sku: "MF-IMP-L-MK" },
    ],
  },
  {
    slug: "cardigan-maille-importation",
    nameFr: "Cardigan Maille Fine Importation",
    nameAr: "كارديغان صوف ناعم مستورد",
    descriptionFr:
      "Cardigan d'importation en maille côtelée douce qui ne bouloche pas, boutons nacrés et coupe féminine.",
    descriptionAr:
      "كارديغان مستورد بخامة ناعمة وأزرار أنيقة.",
    priceTnd: 98,
    compareAtPriceTnd: null,
    categorySlug: "importation",
    images: ["/images/products/import-cardigan.svg"],
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    variants: [
      { size: "Unique", colorName: "Écru", colorHex: "#F5F0E6", stock: 11, sku: "MF-CRD-U-EC" },
      { size: "Unique", colorName: "Noir", colorHex: "#18181B", stock: 9, sku: "MF-CRD-U-NR" },
    ],
  },
  {
    slug: "burkini-noir-minimaliste",
    nameFr: "Burkini 3 Pièces Noir Minimaliste",
    nameAr: "بوركيني أسود بسيط 3 قطع",
    descriptionFr:
      "Burkini noir intemporel 3 pièces avec passepoil beige chic, léger dans l'eau et protecteur UV.",
    descriptionAr:
      "بوركيني أسود أنيق 3 قطع بخامة خفيفة ومقاومة للشمس.",
    priceTnd: 65,
    compareAtPriceTnd: 79,
    categorySlug: "burkinis",
    images: ["/images/products/burkini-noir.svg"],
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    variants: [
      { size: "S", colorName: "Noir & Beige", colorHex: "#1C1917", stock: 6, sku: "MF-BRN-S-NR" },
      { size: "M", colorName: "Noir & Beige", colorHex: "#1C1917", stock: 10, sku: "MF-BRN-M-NR" },
      { size: "L", colorName: "Noir & Beige", colorHex: "#1C1917", stock: 8, sku: "MF-BRN-L-NR" },
      { size: "XL", colorName: "Noir & Beige", colorHex: "#1C1917", stock: 5, sku: "MF-BRN-XL-NR" },
    ],
  },
  {
    slug: "set-maille-cotele-taupe",
    nameFr: "Set Maille Côtelée Taupe",
    nameAr: "طقم محبوك بلون توب",
    descriptionFr:
      "Nouveauté de saison : pull col montant fendu et pantalon droit en maille côtelée fluide. Élégance sans effort.",
    descriptionAr:
      "طقم محبوك أنيق من قطعتين مناسب للإطلالات اليومية الراقية.",
    priceTnd: 119,
    compareAtPriceTnd: null,
    categorySlug: "nouveautes",
    images: ["/images/products/set-maille.svg"],
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Taupe", colorHex: "#9C8C7E", stock: 6, sku: "MF-MLL-S-TP" },
      { size: "M", colorName: "Taupe", colorHex: "#9C8C7E", stock: 9, sku: "MF-MLL-M-TP" },
      { size: "L", colorName: "Taupe", colorHex: "#9C8C7E", stock: 5, sku: "MF-MLL-L-TP" },
    ],
  },
  {
    slug: "ensemble-lin-ivoire",
    nameFr: "Ensemble Chemise & Pantalon Lin Ivoire",
    nameAr: "طقم كتان عاجي",
    descriptionFr:
      "Ensemble aérien en mélange lin et viscose, chemise coupe droite et pantalon large taille haute. Fraîcheur et raffinement.",
    descriptionAr:
      "طقم صيفي أنيق من الكتان والفسكوز بلون عاجي نقي.",
    priceTnd: 135,
    compareAtPriceTnd: 155,
    categorySlug: "nouveautes",
    images: ["/images/products/set-lin.svg"],
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    variants: [
      { size: "S", colorName: "Ivoire", colorHex: "#F7F3EB", stock: 7, sku: "MF-LIN-S-IV" },
      { size: "M", colorName: "Ivoire", colorHex: "#F7F3EB", stock: 10, sku: "MF-LIN-M-IV" },
      { size: "L", colorName: "Ivoire", colorHex: "#F7F3EB", stock: 6, sku: "MF-LIN-L-IV" },
    ],
  },
];

async function main() {
  console.log("Initialisation des données Maison Fariha...");

  // 1. Paramètres boutique par défaut
  await prisma.storeSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      freeShippingThresholdTnd: 180,
      codEnabled: true,
      konnectEnabled: false,
      flouciEnabled: false,
      whatsappNumber: "21623114276",
    },
  });

  // 2. Les 24 gouvernorats tunisiens
  for (const gov of TUNISIA_GOVERNORATES) {
    await prisma.shippingZone.upsert({
      where: { governorate: gov.governorate },
      update: {
        zoneName: gov.zoneName,
        feeTnd: gov.feeTnd,
        estimatedDays: gov.estimatedDays,
      },
      create: {
        governorate: gov.governorate,
        zoneName: gov.zoneName,
        feeTnd: gov.feeTnd,
        estimatedDays: gov.estimatedDays,
        isActive: true,
      },
    });
  }

  // 3. Catégories
  const categoryMap = new Map<string, string>();
  for (const cat of CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }

  // 4. Produits & Variantes
  for (const item of PRODUCTS) {
    const categoryId = categoryMap.get(item.categorySlug);
    if (!categoryId) continue;

    const existing = await prisma.product.findUnique({ where: { slug: item.slug } });
    if (!existing) {
      await prisma.product.create({
        data: {
          slug: item.slug,
          nameFr: item.nameFr,
          nameAr: item.nameAr,
          descriptionFr: item.descriptionFr,
          descriptionAr: item.descriptionAr,
          priceTnd: item.priceTnd,
          compareAtPriceTnd: item.compareAtPriceTnd,
          categoryId,
          images: JSON.stringify(item.images),
          videoUrl: item.videoUrl ?? null,
          isNew: item.isNew,
          isBestSeller: item.isBestSeller,
          isFeatured: item.isFeatured,
          isActive: true,
          variants: {
            create: item.variants,
          },
        },
      });
    }
  }

  // 5. Codes promo de démonstration
  await prisma.promoCode.upsert({
    where: { code: "FARIHA10" },
    update: {},
    create: {
      code: "FARIHA10",
      type: "PERCENT",
      value: 10,
      minOrderTnd: 80,
      isActive: true,
      maxUses: 500,
    },
  });

  await prisma.promoCode.upsert({
    where: { code: "BIENVENUE15" },
    update: {},
    create: {
      code: "BIENVENUE15",
      type: "FIXED",
      value: 15,
      minOrderTnd: 120,
      isActive: true,
      maxUses: 200,
    },
  });

  // 6. Commandes d'exemple pour le back-office
  const existingOrder = await prisma.order.findUnique({ where: { orderNumber: "MF-2026-0001" } });
  const burkini = await prisma.product.findUnique({ where: { slug: "burkini-3-pieces-marbre" } });
  if (!existingOrder && burkini) {
    await prisma.order.create({
      data: {
        orderNumber: "MF-2026-0001",
        customerName: "Sarra Ben Ali",
        customerPhone: "55123456",
        governorate: "Tunis",
        city: "La Marsa",
        address: "14 Rue de la Plage, La Marsa",
        note: "Appeler avant passage SVP",
        paymentMethod: "COD",
        status: "CONFIRMED",
        subtotalTnd: 59,
        discountTnd: 0,
        shippingFeeTnd: 7,
        totalTnd: 66,
        items: {
          create: [
            {
              productId: burkini.id,
              productName: burkini.nameFr,
              variantSize: "M",
              variantColor: "Gris Marbré & Noir",
              unitPriceTnd: 59,
              quantity: 1,
              lineTotalTnd: 59,
            },
          ],
        },
      },
    });
  }

  console.log("Seed Maison Fariha terminé avec succès.");
}

main()
  .catch((err) => {
    console.error("Erreur lors du seed :", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
