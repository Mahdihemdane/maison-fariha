export type Locale = "fr" | "ar";

export interface Dictionary {
  dir: "ltr" | "rtl";
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    shop: string;
    categories: string;
    about: string;
    contact: string;
    wishlist: string;
    cart: string;
    admin: string;
    searchPlaceholder: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  reassurance: {
    deliveryTitle: string;
    deliveryDesc: string;
    codTitle: string;
    codDesc: string;
    whatsappTitle: string;
    whatsappDesc: string;
  };
  sections: {
    featuredCategories: string;
    newArrivals: string;
    bestSellers: string;
    instagramTitle: string;
    instagramSubtitle: string;
    reviewsTitle: string;
    viewAll: string;
  };
  product: {
    addToCart: string;
    orderWhatsapp: string;
    outOfStock: string;
    inStock: string;
    size: string;
    color: string;
    quantity: string;
    description: string;
    freeShippingNote: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    fullName: string;
    phone: string;
    governorate: string;
    city: string;
    address: string;
    note: string;
    promoCode: string;
    applyPromo: string;
    paymentMethod: string;
    codLabel: string;
    codDesc: string;
    submitOrder: string;
    subtotal: string;
    discount: string;
    shipping: string;
    freeShipping: string;
    total: string;
  };
  footer: {
    hours: string;
    delivery: string;
    legal: string;
    shippingReturns: string;
    terms: string;
    privacy: string;
    rights: string;
  };
}

const FR_DICTIONARY: Dictionary = {
  dir: "ltr",
  brandName: "Maison Fariha",
  tagline: "L'élégance féminine tunisienne, pensée au quotidien",
  nav: {
    home: "Accueil",
    shop: "Boutique",
    categories: "Catégories",
    about: "À propos",
    contact: "Contact",
    wishlist: "Favoris",
    cart: "Panier",
    admin: "Admin",
    searchPlaceholder: "Rechercher un set, une veste, un burkini...",
  },
  hero: {
    badge: "Nouvelle Collection 2026",
    title: "L'allure chic & épurée, signée Maison Fariha",
    subtitle:
      "Sets fluides, vestes structurées, pyjamas doux et burkinis élégants. Pensés en Tunisie pour sublimer chaque moment de votre journée.",
    ctaPrimary: "Découvrir la collection",
    ctaSecondary: "Commander sur WhatsApp",
  },
  reassurance: {
    deliveryTitle: "Livraison partout en Tunisie",
    deliveryDesc: "Expédition rapide dans les 24 gouvernorats (24h à 72h)",
    codTitle: "Paiement à la livraison",
    codDesc: "Réglez en espèces à la réception de votre colis, sans carte requise",
    whatsappTitle: "Service client WhatsApp",
    whatsappDesc: "Conseils taille & suivi personnalisé au 23 114 276 (Lun–Sam 10h–19h)",
  },
  sections: {
    featuredCategories: "Catégories en vedette",
    newArrivals: "Nouveautés",
    bestSellers: "Meilleures ventes",
    instagramTitle: "Suivez-nous sur Instagram",
    instagramSubtitle: "Rejoignez plus de 14 400 abonnées sur @maisonfariha",
    reviewsTitle: "Ce que disent nos clientes",
    viewAll: "Voir tout",
  },
  product: {
    addToCart: "Ajouter au panier",
    orderWhatsapp: "Commander via WhatsApp",
    outOfStock: "Rupture de stock",
    inStock: "En stock",
    size: "Taille",
    color: "Couleur",
    quantity: "Quantité",
    description: "Description & détails",
    freeShippingNote: "Livraison gratuite dès 180 DT d'achat partout en Tunisie",
  },
  checkout: {
    title: "Finaliser ma commande",
    subtitle: "Commande rapide sans création de compte",
    fullName: "Nom et prénom",
    phone: "Numéro de téléphone (8 chiffres)",
    governorate: "Gouvernorat",
    city: "Ville / Délégation",
    address: "Adresse complète",
    note: "Note pour la livraison (optionnel)",
    promoCode: "Code promo",
    applyPromo: "Appliquer",
    paymentMethod: "Mode de paiement",
    codLabel: "Paiement à la livraison (Espèces)",
    codDesc: "Payez directement au livreur à la réception de votre commande.",
    submitOrder: "Confirmer la commande",
    subtotal: "Sous-total",
    discount: "Réduction",
    shipping: "Livraison",
    freeShipping: "Gratuite",
    total: "Total à payer",
  },
  footer: {
    hours: "Lundi à Samedi : 10h – 19h",
    delivery: "Livraison partout en Tunisie (24 gouvernorats)",
    legal: "Informations",
    shippingReturns: "Livraison et retours",
    terms: "Conditions générales de vente",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
  },
};

const AR_DICTIONARY: Dictionary = {
  dir: "rtl",
  brandName: "ميزون فريحة",
  tagline: "الأناقة النسائية التونسية بأسلوب عصري وبسيط",
  nav: {
    home: "الرئيسية",
    shop: "المتجر",
    categories: "الأقسام",
    about: "من نحن",
    contact: "اتصل بنا",
    wishlist: "المفضلة",
    cart: "السلة",
    admin: "الإدارة",
    searchPlaceholder: "ابحثي عن طقم، جاكيت، بوركيني...",
  },
  hero: {
    badge: "التشكيلة الجديدة 2026",
    title: "أناقة راقية وبسيطة بتوقيع ميزون فريحة",
    subtitle:
      "أطقم مريحة، جاكيتات أنيقة، بيجامات ناعمة وبوركيني عصري. توصيل سريع لكافة ولايات تونس.",
    ctaPrimary: "اكتشفي التشكيلة",
    ctaSecondary: "الطلب عبر واتساب",
  },
  reassurance: {
    deliveryTitle: "توصيل لكل ولايات تونس",
    deliveryDesc: "شحن سريع إلى جميع الولايات الـ 24 خلال 24 إلى 72 ساعة",
    codTitle: "الدفع عند الاستلام",
    codDesc: "ادفعي نقداً عند استلام طلبيتك بكل أمان",
    whatsappTitle: "خدمة حرفاء عبر واتساب",
    whatsappDesc: "استشارة المقاسات والمتابعة على 276 114 23 (الإثنين – السبت 10:00 – 19:00)",
  },
  sections: {
    featuredCategories: "أبرز الأقسام",
    newArrivals: "وصلنا حديثاً",
    bestSellers: "الأكثر مبيعاً",
    instagramTitle: "تابعونا على إنستغرام",
    instagramSubtitle: "انضمي إلى أكثر من 14,400 متابعة على maisonfariha@",
    reviewsTitle: "آراء حرفائنا",
    viewAll: "عرض الكل",
  },
  product: {
    addToCart: "أضيفي إلى السلة",
    orderWhatsapp: "اطلبي عبر واتساب",
    outOfStock: "نفد المخزون",
    inStock: "متوفر",
    size: "المقاس",
    color: "اللون",
    quantity: "الكمية",
    description: "الوصف والتفاصيل",
    freeShippingNote: "توصيل مجاني للطلبات فوق 180 دينار في كامل تونس",
  },
  checkout: {
    title: "إتمام الطلب",
    subtitle: "طلب سريع بدون الحاجة لإنشاء حساب",
    fullName: "الاسم واللقب",
    phone: "رقم الهاتف (8 أرقام)",
    governorate: "الولاية",
    city: "المدينة / المعتمدية",
    address: "العنوان الكامل",
    note: "ملاحظة للتوصيل (اختياري)",
    promoCode: "رمز التخفيض",
    applyPromo: "تطبيق",
    paymentMethod: "طريقة الدفع",
    codLabel: "الدفع عند الاستلام",
    codDesc: "ادفعي مباشرة عند استلام الطلب.",
    submitOrder: "تأكيد الطلب",
    subtotal: "المجموع الفرعي",
    discount: "التخفيض",
    shipping: "التوصيل",
    freeShipping: "مجاني",
    total: "المجموع النهائي",
  },
  footer: {
    hours: "الإثنين إلى السبت: 10:00 – 19:00",
    delivery: "توصيل لكافة ولايات تونس (24 ولاية)",
    legal: "معلومات قانونية",
    shippingReturns: "التوصيل والاستبدال",
    terms: "شروط البيع",
    privacy: "سياسة الخصوصية",
    rights: "جميع الحقوق محفوظة.",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "ar" ? AR_DICTIONARY : FR_DICTIONARY;
}
