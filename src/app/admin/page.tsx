"use client";

import React, { useCallback, useState } from "react";
import { Download, Lock, Package, Percent, Plus, ShoppingCart, Truck } from "lucide-react";
import { formatTnd } from "@/lib/pricing";

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  governorate: string;
  city: string;
  status: string;
  paymentMethod: string;
  totalTnd: number;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    variantSize: string;
    variantColor: string;
    quantity: number;
  }>;
}

interface AdminProduct {
  id: string;
  slug: string;
  nameFr: string;
  priceTnd: number;
  compareAtPriceTnd: number | null;
  categoryNameFr: string;
  variants: Array<{
    id: string;
    size: string;
    colorName: string;
    stock: number;
  }>;
}

interface AdminPromo {
  id: string;
  code: string;
  type: string;
  value: number;
  minOrderTnd: number | null;
  usageCount: number;
  isActive: boolean;
}

interface AdminShippingZone {
  id: string;
  governorate: string;
  zoneName: string;
  feeTnd: number;
  estimatedDays: string;
  isActive: boolean;
}

interface AdminCategory {
  id: string;
  slug: string;
  nameFr: string;
}

type AdminTab = "orders" | "products" | "promos" | "shipping";

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [promos, setPromos] = useState<AdminPromo[]>([]);
  const [zones, setZones] = useState<AdminShippingZone[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [freeThreshold, setFreeThreshold] = useState(180);
  const [konnectEnabled, setKonnectEnabled] = useState(false);
  const [flouciEnabled, setFlouciEnabled] = useState(false);

  // Formulaire nouveau code promo
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoType, setNewPromoType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [newPromoValue, setNewPromoValue] = useState(10);

  // Formulaire nouveau produit
  const [newProdName, setNewProdName] = useState("");
  const [newProdSlug, setNewProdSlug] = useState("");
  const [newProdPrice, setNewProdPrice] = useState(99);
  const [newProdCatId, setNewProdCatId] = useState("");
  const [newProdImage, setNewProdImage] = useState("/images/products/set-celine.svg");
  const [newProdVideo, setNewProdVideo] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("Nouvelle pièce Maison Fariha, coupe chic et confortable.");

  const loadDashboard = useCallback(async (key: string) => {
    const headers = { "x-admin-key": key };
    const [ordersRes, settingsRes, productsRes] = await Promise.all([
      fetch("/api/orders", { headers }),
      fetch("/api/admin/settings", { headers }),
      fetch("/api/products"),
    ]);

    if (!ordersRes.ok || !settingsRes.ok) {
      setAuthError("Clé d'accès administrateur invalide.");
      setAuthenticated(false);
      return;
    }

    const ordersData = (await ordersRes.json()) as { orders: AdminOrder[] };
    const settingsData = (await settingsRes.json()) as {
      settings: {
        freeShippingThresholdTnd: number;
        konnectEnabled: boolean;
        flouciEnabled: boolean;
      };
      shippingZones: AdminShippingZone[];
      promoCodes: AdminPromo[];
      categories: AdminCategory[];
    };
    const productsData = (await productsRes.json()) as { products: AdminProduct[] };

    setOrders(ordersData.orders);
    setZones(settingsData.shippingZones);
    setPromos(settingsData.promoCodes);
    setCategories(settingsData.categories);
    setNewProdCatId(settingsData.categories[0]?.id ?? "");
    setFreeThreshold(settingsData.settings.freeShippingThresholdTnd);
    setKonnectEnabled(settingsData.settings.konnectEnabled);
    setFlouciEnabled(settingsData.settings.flouciEnabled);
    setProducts(productsData.products);
    setAuthenticated(true);
    setAuthError(null);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await loadDashboard(adminKey);
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({ status }),
    });
    await loadDashboard(adminKey);
  };

  const handleExportCsv = async () => {
    const res = await fetch("/api/orders?format=csv", {
      headers: { "x-admin-key": adminKey },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "commandes-maison-fariha.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdCatId) return;
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({
        nameFr: newProdName,
        nameAr: newProdName,
        slug: newProdSlug,
        descriptionFr: newProdDesc,
        descriptionAr: newProdDesc,
        priceTnd: Number(newProdPrice),
        compareAtPriceTnd: null,
        categoryId: newProdCatId,
        images: [newProdImage],
        videoUrl: newProdVideo.trim() || null,
        isNew: true,
        isBestSeller: false,
        isFeatured: true,
        isActive: true,
        variants: [
          { size: "S", colorName: "Beige", colorHex: "#D6C5B3", stock: 5 },
          { size: "M", colorName: "Beige", colorHex: "#D6C5B3", stock: 8 },
          { size: "L", colorName: "Beige", colorHex: "#D6C5B3", stock: 5 },
        ],
      }),
    });
    setNewProdName("");
    setNewProdSlug("");
    await loadDashboard(adminKey);
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({
        code: newPromoCode,
        type: newPromoType,
        value: Number(newPromoValue),
        minOrderTnd: 50,
        isActive: true,
      }),
    });
    setNewPromoCode("");
    await loadDashboard(adminKey);
  };

  const handleTogglePromo = async (id: string, current: boolean) => {
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({ togglePromoId: id, togglePromoActive: !current }),
    });
    await loadDashboard(adminKey);
  };

  const handleSaveShippingSettings = async () => {
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({
        freeShippingThresholdTnd: Number(freeThreshold),
        konnectEnabled,
        flouciEnabled,
      }),
    });
    await loadDashboard(adminKey);
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <form
          onSubmit={handleLogin}
          className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center"
        >
          <Lock className="mx-auto h-10 w-10" />
          <h1 className="font-serif-display text-2xl font-medium">Back-Office Maison Fariha</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Saisissez votre clé d&apos;accès (par défaut dans .env : fariha-admin-2026)
          </p>
          <input
            type="password"
            required
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Clé d'accès admin"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm outline-none"
          />
          {authError && <p className="text-xs text-red-500">{authError}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-neutral-950 py-3 text-sm font-semibold text-white dark:bg-neutral-100 dark:text-neutral-950"
          >
            Accéder au tableau de bord
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-display text-3xl font-medium">Administration Maison Fariha</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Gestion des commandes, produits, stocks, codes promo et livraison.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--bg-muted)]"
        >
          <Download className="h-4 w-4" />
          Exporter commandes CSV
        </button>
      </div>

      {/* Onglets */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "orders", label: `Commandes (${orders.length})`, icon: ShoppingCart },
          { id: "products", label: `Produits (${products.length})`, icon: Package },
          { id: "promos", label: `Codes Promo (${promos.length})`, icon: Percent },
          { id: "shipping", label: "Livraison & Paiements", icon: Truck },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Contenu Onglet Commandes */}
      {activeTab === "orders" && (
        <div className="overflow-x-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
              <tr>
                <th className="px-4 py-3">N°</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Gouvernorat</th>
                <th className="px-4 py-3">Articles</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                  <td className="px-4 py-3">
                    <div>{order.customerName}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{order.customerPhone}</div>
                  </td>
                  <td className="px-4 py-3">
                    {order.governorate} · {order.city}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {order.items.map((i) => (
                      <div key={i.id}>
                        {i.quantity}x {i.productName} ({i.variantSize})
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatTnd(order.totalTnd)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs"
                    >
                      <option value="PENDING">En attente</option>
                      <option value="CONFIRMED">Confirmée</option>
                      <option value="SHIPPED">Expédiée</option>
                      <option value="DELIVERED">Livrée</option>
                      <option value="CANCELLED">Annulée</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Contenu Onglet Produits */}
      {activeTab === "products" && (
        <div className="space-y-8">
          <form
            onSubmit={handleCreateProduct}
            className="grid grid-cols-1 gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:grid-cols-3"
          >
            <h2 className="font-serif-display text-lg font-medium sm:col-span-3">
              Ajouter un produit rapide
            </h2>
            <input
              required
              value={newProdName}
              onChange={(e) => setNewProdName(e.target.value)}
              placeholder="Nom du produit *"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              required
              value={newProdSlug}
              onChange={(e) => setNewProdSlug(e.target.value)}
              placeholder="Slug URL (ex. veste-beige) *"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              required
              type="number"
              value={newProdPrice}
              onChange={(e) => setNewProdPrice(Number(e.target.value))}
              placeholder="Prix (DT)"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <select
              value={newProdCatId}
              onChange={(e) => setNewProdCatId(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nameFr}
                </option>
              ))}
            </select>
            <input
              value={newProdImage}
              onChange={(e) => setNewProdImage(e.target.value)}
              placeholder="URL image"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              value={newProdVideo}
              onChange={(e) => setNewProdVideo(e.target.value)}
              placeholder="URL vidéo (optionnel)"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              value={newProdDesc}
              onChange={(e) => setNewProdDesc(e.target.value)}
              placeholder="Description"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm sm:col-span-2"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
            >
              <Plus className="h-4 w-4" />
              Créer produit
            </button>
          </form>

          <div className="overflow-x-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th className="px-4 py-3">Produit</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">Prix</th>
                  <th className="px-4 py-3">Stock total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium">{p.nameFr}</td>
                    <td className="px-4 py-3 text-xs">{p.categoryNameFr}</td>
                    <td className="px-4 py-3 font-semibold">{formatTnd(p.priceTnd)}</td>
                    <td className="px-4 py-3 text-xs">
                      {p.variants.reduce((sum, v) => sum + v.stock, 0)} unités (
                      {p.variants.length} variantes)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contenu Onglet Promos */}
      {activeTab === "promos" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreatePromo}
            className="flex flex-wrap items-center gap-3 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
          >
            <input
              required
              value={newPromoCode}
              onChange={(e) => setNewPromoCode(e.target.value)}
              placeholder="Code (ex. ETE20)"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-sm uppercase"
            />
            <select
              value={newPromoType}
              onChange={(e) => setNewPromoType(e.target.value as "PERCENT" | "FIXED")}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            >
              <option value="PERCENT">Pourcentage (%)</option>
              <option value="FIXED">Montant fixe (DT)</option>
            </select>
            <input
              type="number"
              required
              value={newPromoValue}
              onChange={(e) => setNewPromoValue(Number(e.target.value))}
              className="w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-full bg-neutral-950 px-5 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
            >
              Créer code promo
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {promos.map((promo) => (
              <div
                key={promo.id}
                className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <div>
                  <p className="font-semibold">{promo.code}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {promo.type === "PERCENT" ? `${promo.value}%` : formatTnd(promo.value)} ·{" "}
                    {promo.usageCount} utilisation(s)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePromo(promo.id, promo.isActive)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    promo.isActive
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {promo.isActive ? "Actif" : "Inactif"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contenu Onglet Livraison & Paiements */}
      {activeTab === "shipping" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div>
              <label className="block text-xs font-semibold uppercase text-[var(--text-secondary)]">
                Seuil livraison gratuite (DT)
              </label>
              <input
                type="number"
                value={freeThreshold}
                onChange={(e) => setFreeThreshold(Number(e.target.value))}
                className="mt-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={konnectEnabled}
                onChange={(e) => setKonnectEnabled(e.target.checked)}
              />
              Activer Konnect
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={flouciEnabled}
                onChange={(e) => setFlouciEnabled(e.target.checked)}
              />
              Activer Flouci
            </label>

            <button
              type="button"
              onClick={handleSaveShippingSettings}
              className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
            >
              Enregistrer
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {zones.map((z) => (
              <div
                key={z.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-sm"
              >
                <p className="font-semibold">{z.governorate}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {z.zoneName} · {z.estimatedDays}
                </p>
                <p className="mt-1 font-medium">{formatTnd(z.feeTnd)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
