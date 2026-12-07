# Maison Fariha — Boutique E-commerce Officielle (Tunisie)

> **Auteurs & Propriété :** **Mahdi Hemdane** (`mahdihemdane`) & **Fariha Ben Rejeb** (`@maisonfariha`)  
> Tous droits réservés © 2026 Maison Fariha.

---

## Présentation

Site e-commerce moderne, rapide et **mobile-first** conçu pour la marque tunisienne de prêt-à-porter féminin **Maison Fariha** (fondée par **Fariha Ben Rejeb**).

- **Identité visuelle :** chic, épurée, noir / blanc / beige, typographie *Playfair Display* & *Plus Jakarta Sans* + support **Arabe (RTL)**.
- **Devise & Logistique :** Dinars Tunisiens (**TND / DT**), livraison dans les **24 gouvernorats tunisiens** avec seuil de livraison gratuite configurable.
- **Contact officiel :** Téléphone & WhatsApp `23 114 276` · Horaires : Lundi à Samedi, 10h – 19h · Instagram & TikTok `@maisonfariha`.

---

## Fonctionnalités principales

### Boutique cliente
- **Accueil éditorial :** bannière hero Nouvelle Collection, catégories en vedette, nouveautés, meilleures ventes, grille Instagram `@maisonfariha`, avis clientes et bandeau de réassurance.
- **Catalogue & Recherche :** filtres par catégorie (*Sets*, *Vestes*, *Burkinis*, *Pyjamas*, *Importation*, *Nouveautés*), taille, couleur, prix max, tri et barre de recherche avec suggestions instantanées.
- **Fiche produit :** galerie photos/vidéo, prix en DT (et prix barré pour les promotions), sélection taille/couleur avec stock en direct, ajout au panier et bouton **Commander via WhatsApp**.
- **Panier & Checkout sans compte :** formulaire simple (nom, téléphone tunisien validé, gouvernorat, ville, adresse, note), calcul automatique des frais de livraison, codes promo (`FARIHA10`, `BIENVENUE15`), paiement à la livraison (COD) par défaut (options **Konnect** / **Flouci** activables) et lien de confirmation WhatsApp.
- **Liste de souhaits (Favoris)** persistée localement et pages légales/info (*À propos*, *Contact*, *Livraison et retours*, *CGV*, *Politique de confidentialité*).
- **SEO & Analytics :** balises Open Graph, `sitemap.xml`, `robots.txt`, Meta Pixel et Google Analytics 4 prêts à brancher.

### Back-Office Administrateur (`/admin`)
- Suivi et mise à jour des statuts de commande (`PENDING`, `CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED`).
- Export des commandes au format **CSV**.
- Ajout rapide de produits (images, vidéo, variantes, stock).
- Gestion des codes promo, des tarifs par gouvernorat, du seuil de livraison gratuite et des paiements en ligne.

---

## Stack technique

- **Framework :** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styles :** Tailwind CSS v4 (mode clair & mode sombre)
- **Base de données :** Prisma ORM + SQLite en local (prêt pour PostgreSQL en production)
- **Validation & Tests :** Zod + Vitest

---

## Installation et lancement en local

```bash
# 1. Installer les dépendances
pnpm install

# 2. Copier la configuration d'environnement
cp .env.example .env

# 3. Initialiser la base de données et les données d'exemple (12 produits, 24 gouvernorats)
pnpm db:generate
pnpm db:push
pnpm db:seed

# 4. Lancer le serveur de développement
pnpm dev
```

Accès local :
- **Boutique :** `http://localhost:3000`
- **Back-Office Admin :** `http://localhost:3000/admin` (clé par défaut dans `.env` : `fariha-admin-2026` — à modifier impérativement en production)

---

## Scripts disponibles

| Commande | Description |
| :--- | :--- |
| `pnpm dev` | Lance le serveur de développement Next.js |
| `pnpm build` | Compile l'application pour la production |
| `pnpm typecheck` | Vérifie le typage TypeScript (`tsc --noEmit`) |
| `pnpm lint` | Analyse le code avec ESLint |
| `pnpm test` | Exécute la suite de tests unitaires Vitest |
| `pnpm db:seed` | Peuple la base de données avec les données initiales |

---

## Licence & Droits d'auteur

© 2026 **Mahdi Hemdane** (`mahdihemdane`) & **Fariha Ben Rejeb** (`Maison Fariha`).  
Code source privé — reproduction, distribution ou utilisation non autorisée interdite.
