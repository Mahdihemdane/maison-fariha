export interface ProductVariantDTO {
  id: string;
  size: string;
  colorName: string;
  colorHex: string;
  stock: number;
  sku: string | null;
}

export interface ProductDTO {
  id: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  descriptionAr: string;
  priceTnd: number;
  compareAtPriceTnd: number | null;
  categoryId: string;
  categorySlug: string;
  categoryNameFr: string;
  categoryNameAr: string;
  images: string[];
  videoUrl: string | null;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isActive?: boolean;
  variants: ProductVariantDTO[];
}

export interface CategoryDTO {
  id: string;
  slug: string;
  nameFr: string;
  nameAr: string;
  descriptionFr: string;
  image: string;
  sortOrder: number;
  isFeatured: boolean;
}

export interface InstagramPostItem {
  id: string;
  image: string;
  captionFr: string;
  likes: string;
  isVideo: boolean;
  productSlug: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  commentFr: string;
  productNameFr: string;
}

export const INSTAGRAM_FEED: InstagramPostItem[] = [
  {
    id: "ig-1",
    image: "/images/products/burkini-marbre.svg",
    captionFr: "Burkini 3 pièces à 59 DT — L'incontournable de l'été ☀️",
    likes: "1,2 K",
    isVideo: false,
    productSlug: "burkini-3-pieces-marbre",
  },
  {
    id: "ig-2",
    image: "/images/products/set-lina-bleu.svg",
    captionFr: "Set Lina en Bleu Ardoise — Coupe large & confort absolu 🤍",
    likes: "980",
    isVideo: true,
    productSlug: "set-lina-capuche-zippe",
  },
  {
    id: "ig-3",
    image: "/images/products/set-lina-chocolat.svg",
    captionFr: "Set Lina Chocolat — Disponible de S à L ✨",
    likes: "1,4 K",
    isVideo: true,
    productSlug: "set-lina-capuche-zippe",
  },
  {
    id: "ig-4",
    image: "/images/products/set-celine.svg",
    captionFr: "Set Céline Beige Sable — L'élégance sans effort 🤎",
    likes: "865",
    isVideo: false,
    productSlug: "set-celine-long-beige",
  },
  {
    id: "ig-5",
    image: "/images/products/veste-blazer.svg",
    captionFr: "Blazer structuré Maison Fariha — Indispensable du dressing 🖤",
    likes: "740",
    isVideo: false,
    productSlug: "veste-blazer-fariha-noir",
  },
  {
    id: "ig-6",
    image: "/images/products/pyjama-coton.svg",
    captionFr: "Pyjama Lab en coton doux — Douceur garantie 🌙",
    likes: "1,1 K",
    isVideo: true,
    productSlug: "pyjama-lab-coton-doux",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Ines K.",
    city: "Tunis, El Menzah",
    rating: 5,
    commentFr:
      "J'ai commandé le Set Lina Chocolat via Instagram, reçu en 24h ! Le tissu est épais et la coupe est magnifique.",
    productNameFr: "Set Lina Capuche & Pantalon Large",
  },
  {
    id: "rev-2",
    name: "Meriem B.",
    city: "Sousse",
    rating: 5,
    commentFr:
      "Le Burkini 3 pièces à 59 DT est une pépite ! Léger, opaque et sèche très vite. Service WhatsApp super réactif.",
    productNameFr: "Burkini 3 Pièces Marbré",
  },
  {
    id: "rev-3",
    name: "Yasmine M.",
    city: "Sfax",
    rating: 5,
    commentFr:
      "Toujours fidèle à Maison Fariha. Les vestes d'importation et les sets sont d'une qualité irréprochable.",
    productNameFr: "Veste Blazer Structurée Fariha",
  },
];
