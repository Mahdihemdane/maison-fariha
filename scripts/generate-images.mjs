import fs from "node:fs";
import path from "node:path";

const products = [
  { file: "burkini-marbre.svg", title: "Burkini 3 Pièces", sub: "Édition Marbrée", bg: "#E7E2DA", accent: "#262626", silhouette: "burkini" },
  { file: "burkini-noir.svg", title: "Burkini Minimaliste", sub: "Noir & Passepoil Beige", bg: "#1E1D1B", accent: "#E7DFD3", silhouette: "burkini" },
  { file: "set-lina-bleu.svg", title: "Set Lina", sub: "Bleu Ardoise", bg: "#DFE4EA", accent: "#4A5A70", silhouette: "set" },
  { file: "set-lina-chocolat.svg", title: "Set Lina", sub: "Chocolat Intense", bg: "#EAE2DA", accent: "#3E2C27", silhouette: "set" },
  { file: "set-celine.svg", title: "Set Céline", sub: "Beige Sable", bg: "#F2ECE3", accent: "#8E7A65", silhouette: "set" },
  { file: "veste-blazer.svg", title: "Blazer Fariha", sub: "Coupe Structurée", bg: "#18181B", accent: "#F5F1EB", silhouette: "jacket" },
  { file: "veste-trench.svg", title: "Trench Fluide", sub: "Camel Signature", bg: "#EFE6D8", accent: "#8C6239", silhouette: "jacket" },
  { file: "pyjama-coton.svg", title: "Pyjama Lab", sub: "Coton Doux", bg: "#F7F1E5", accent: "#C49E48", silhouette: "pyjama" },
  { file: "pyjama-satin.svg", title: "Pyjama Satin", sub: "Champagne Glacé", bg: "#EFE7DC", accent: "#2A2623", silhouette: "pyjama" },
  { file: "import-bomber.svg", title: "Bomber Daim", sub: "Série Importation", bg: "#E7DFD7", accent: "#5C473B", silhouette: "jacket" },
  { file: "import-cardigan.svg", title: "Cardigan Maille", sub: "Écru Parisien", bg: "#F5F2EC", accent: "#3F3A36", silhouette: "jacket" },
  { file: "set-maille.svg", title: "Set Maille", sub: "Côtelé Taupe", bg: "#EAE4DC", accent: "#7A6B5D", silhouette: "set" },
  { file: "set-lin.svg", title: "Ensemble Lin", sub: "Ivoire Aérien", bg: "#F6F3EC", accent: "#6F6558", silhouette: "set" },
];

const categories = [
  { file: "sets.svg", title: "Sets & Survêtements", sub: "Confort Chic", bg: "#EAE3D9", accent: "#1C1917" },
  { file: "vestes.svg", title: "Vestes & Blazers", sub: "Coupes Structurées", bg: "#1C1917", accent: "#F5EFE6" },
  { file: "burkinis.svg", title: "Burkinis 3 Pièces", sub: "À partir de 59 DT", bg: "#E3E6EA", accent: "#1E293B" },
  { file: "pyjamas.svg", title: "Pyjamas Doux", sub: "Coton & Satin", bg: "#F5EFE6", accent: "#574C41" },
  { file: "importation.svg", title: "Importation", sub: "Séries Limitées", bg: "#E8DED2", accent: "#3E2C27" },
  { file: "nouveautes.svg", title: "Nouveautés", sub: "Collection 2026", bg: "#141414", accent: "#E7DFD3" },
];

function silhouettePath(type, stroke) {
  if (type === "jacket") {
    return `<path d="M220 190 L265 160 L300 205 L335 160 L380 190 L410 295 L370 310 L360 245 L360 510 L240 510 L240 245 L230 310 L190 295 Z" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M265 160 L300 265 L335 160" fill="none" stroke="${stroke}" stroke-width="2"/>`;
  }
  if (type === "burkini") {
    return `<path d="M235 170 L270 155 L300 175 L330 155 L365 170 L395 270 L362 282 L352 225 L358 370 L242 370 L248 225 L238 282 L205 270 Z" fill="none" stroke="${stroke}" stroke-width="2.5"/>
            <path d="M252 370 L245 560 L288 560 L300 430 L312 560 L355 560 L348 370" fill="none" stroke="${stroke}" stroke-width="2.5"/>`;
  }
  return `<path d="M235 180 L272 162 L300 185 L328 162 L365 180 L392 275 L358 286 L350 230 L352 345 L248 345 L250 230 L242 286 L208 275 Z" fill="none" stroke="${stroke}" stroke-width="2.5"/>
          <path d="M250 360 L238 565 L286 565 L300 420 L314 565 L362 565 L350 360 Z" fill="none" stroke="${stroke}" stroke-width="2.5"/>`;
}

function buildSvg({ title, sub, bg, accent, silhouette = "set" }) {
  const isDark = bg.startsWith("#1");
  const muted = isDark ? "rgba(255,255,255,0.65)" : "rgba(20,20,20,0.55)";
  const border = isDark ? "rgba(255,255,255,0.14)" : "rgba(20,20,20,0.12)";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <rect width="600" height="760" fill="${bg}"/>
  <rect x="24" y="24" width="552" height="712" fill="none" stroke="${border}" stroke-width="1.5"/>
  <circle cx="300" cy="94" r="32" fill="none" stroke="${accent}" stroke-width="1.4"/>
  <text x="300" y="102" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="2" fill="${accent}">MF</text>
  ${silhouettePath(silhouette, accent)}
  <text x="300" y="642" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="${accent}">${title}</text>
  <text x="300" y="676" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" letter-spacing="3" fill="${muted}">${sub.toUpperCase()}</text>
  <text x="300" y="712" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" letter-spacing="4" fill="${muted}">MAISON FARIHA · TUNISIE</text>
</svg>`;
}

const prodDir = path.join(process.cwd(), "public", "images", "products");
const catDir = path.join(process.cwd(), "public", "images", "categories");
fs.mkdirSync(prodDir, { recursive: true });
fs.mkdirSync(catDir, { recursive: true });

for (const p of products) {
  fs.writeFileSync(path.join(prodDir, p.file), buildSvg(p), "utf8");
}
for (const c of categories) {
  fs.writeFileSync(path.join(catDir, c.file), buildSvg(c), "utf8");
}
console.log(`Generated ${products.length} product SVGs and ${categories.length} category SVGs.`);
