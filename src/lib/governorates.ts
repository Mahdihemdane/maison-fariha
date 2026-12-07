export interface GovernorateZoneSeed {
  governorate: string;
  zoneName: string;
  feeTnd: number;
  estimatedDays: string;
}

/**
 * Les 24 gouvernorats tunisiens avec zone logistique, tarif par défaut en DT et délai estimé.
 */
export const TUNISIA_GOVERNORATES: readonly GovernorateZoneSeed[] = [
  { governorate: "Tunis", zoneName: "Grand Tunis", feeTnd: 7, estimatedDays: "24h" },
  { governorate: "Ariana", zoneName: "Grand Tunis", feeTnd: 7, estimatedDays: "24h" },
  { governorate: "Ben Arous", zoneName: "Grand Tunis", feeTnd: 7, estimatedDays: "24h" },
  { governorate: "Manouba", zoneName: "Grand Tunis", feeTnd: 7, estimatedDays: "24h" },
  { governorate: "Nabeul", zoneName: "Cap Bon & Nord", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Bizerte", zoneName: "Cap Bon & Nord", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Zaghouan", zoneName: "Cap Bon & Nord", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Béja", zoneName: "Nord-Ouest", feeTnd: 8, estimatedDays: "48h" },
  { governorate: "Jendouba", zoneName: "Nord-Ouest", feeTnd: 8, estimatedDays: "48h" },
  { governorate: "Kef", zoneName: "Nord-Ouest", feeTnd: 8, estimatedDays: "48h" },
  { governorate: "Siliana", zoneName: "Nord-Ouest", feeTnd: 8, estimatedDays: "48h" },
  { governorate: "Sousse", zoneName: "Sahel & Centre", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Monastir", zoneName: "Sahel & Centre", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Mahdia", zoneName: "Sahel & Centre", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Sfax", zoneName: "Sahel & Centre", feeTnd: 8, estimatedDays: "24-48h" },
  { governorate: "Kairouan", zoneName: "Centre", feeTnd: 8, estimatedDays: "48h" },
  { governorate: "Kasserine", zoneName: "Centre", feeTnd: 9, estimatedDays: "48-72h" },
  { governorate: "Sidi Bouzid", zoneName: "Centre", feeTnd: 9, estimatedDays: "48-72h" },
  { governorate: "Gabès", zoneName: "Sud", feeTnd: 9, estimatedDays: "48-72h" },
  { governorate: "Médenine", zoneName: "Sud", feeTnd: 9, estimatedDays: "48-72h" },
  { governorate: "Tataouine", zoneName: "Sud", feeTnd: 10, estimatedDays: "48-72h" },
  { governorate: "Gafsa", zoneName: "Sud", feeTnd: 9, estimatedDays: "48-72h" },
  { governorate: "Tozeur", zoneName: "Sud", feeTnd: 10, estimatedDays: "48-72h" },
  { governorate: "Kébili", zoneName: "Sud", feeTnd: 10, estimatedDays: "48-72h" },
] as const;

export const GOVERNORATE_NAMES = TUNISIA_GOVERNORATES.map((g) => g.governorate);
