"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Download,
  Edit3,
  FolderTree,
  Lock,
  LogOut,
  Package,
  Percent,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  Truck,
} from "lucide-react";
import { formatTnd } from "@/lib/pricing";
import type { ProductDTO } from "@/lib/catalog-data";
import { AdminProductModal, type AdminProductEditable } from "@/components/AdminProductModal";

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  governorate: string;
  city: string;
  address: string;
  note: string | null;
  promoCode: string | null;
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
  nameAr: string;
  descriptionFr: string;
  image: string;
  sortOrder: number;
  isFeatured: boolean;
}

type AdminTab = "orders" | "products" | "categories" | "promos" | "shipping";

const ADMIN_SESSION_KEY = "mf_admin_key_v1";

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [productSearch, setProductSearch] = useState("");
  const [promos, setPromos] = useState<AdminPromo[]>([]);
  const [zones, setZones] = useState<AdminShippingZone[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [freeThreshold, setFreeThreshold] = useState(180);
  const [konnectEnabled, setKonnectEnabled] = useState(false);
  const [flouciEnabled, setFlouciEnabled] = useState(false);

  // Modale création/édition produit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProductEditable | null>(null);

  // Formulaire nouveau code promo
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoType, setNewPromoType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [newPromoValue, setNewPromoValue] = useState(10);
  const [newPromoMin, setNewPromoMin] = useState(50);

  // Formulaire nouvelle catégorie
  const [newCatNameFr, setNewCatNameFr] = useState("");
  const [newCatNameAr, setNewCatNameAr] = useState("");
  const [newCatSlug, setNewCatSlug] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatImage, setNewCatImage] = useState("/images/categories/sets.svg");

  const [feedback, setFeedback] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2600);
  };

  const loadDashboard = useCallback(async (key: string) => {
    const headers = { "x-admin-key": key };
    const [ordersRes, settingsRes, productsRes] = await Promise.all([
      fetch("/api/orders", { headers }),
      fetch("/api/admin/settings", { headers }),
      fetch("/api/products?includeInactive=1", { headers }),
    ]);

    if (!ordersRes.ok || !settingsRes.ok) {
      setAuthError("Clé d'accès administrateur invalide.");
      setAuthenticated(false);
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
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
    const productsData = (await productsRes.json()) as { products: ProductDTO[] };

    setOrders(ordersData.orders);
    setZones(settingsData.shippingZones);
    setPromos(settingsData.promoCodes);
    setCategories(settingsData.categories);
    setFreeThreshold(settingsData.settings.freeShippingThresholdTnd);
    setKonnectEnabled(settingsData.settings.konnectEnabled);
    setFlouciEnabled(settingsData.settings.flouciEnabled);
    setProducts(productsData.products);
    setAuthenticated(true);
    setAuthError(null);
    sessionStorage.setItem(ADMIN_SESSION_KEY, key);
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (saved) {
      setAdminKey(saved);
      void loadDashboard(saved);
    }
  }, [loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await loadDashboard(adminKey);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthenticated(false);
    setAdminKey("");
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({ status }),
    });
    await loadDashboard(adminKey);
    showNotice("Statut de la commande mis à jour.");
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

  const openNewProductModal = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditProductModal = (p: ProductDTO) => {
    setEditingProduct({
      id: p.id,
      slug: p.slug,
      nameFr: p.nameFr,
      nameAr: p.nameAr,
      descriptionFr: p.descriptionFr,
      descriptionAr: p.descriptionAr,
      priceTnd: p.priceTnd,
      compareAtPriceTnd: p.compareAtPriceTnd,
      categoryId: p.categoryId,
      images: p.images,
      videoUrl: p.videoUrl,
      isNew: p.isNew,
      isBestSeller: p.isBestSeller,
      isFeatured: p.isFeatured,
      isActive: p.isActive ?? true,
      variants: p.variants.map((v) => ({
        size: v.size,
        colorName: v.colorName,
        colorHex: v.colorHex,
        stock: v.stock,
        sku: v.sku ?? "",
      })),
    });
    setModalOpen(true);
  };

  const handleArchiveProduct = async (productId: string) => {
    await fetch(`/api/products/${productId}`, {
      method: "DELETE",
      headers: { "x-admin-key": adminKey },
    });
    await loadDashboard(adminKey);
    showNotice("Produit archivé de la boutique.");
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({
        nameFr: newCatNameFr,
        nameAr: newCatNameAr || newCatNameFr,
        slug: newCatSlug,
        descriptionFr: newCatDesc || newCatNameFr,
        image: newCatImage,
        sortOrder: categories.length + 1,
        isFeatured: true,
      }),
    });
    if (res.ok) {
      setNewCatNameFr("");
      setNewCatNameAr("");
      setNewCatSlug("");
      setNewCatDesc("");
      await loadDashboard(adminKey);
      showNotice("Catégorie créée avec succès.");
    }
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
        minOrderTnd: Number(newPromoMin),
        isActive: true,
      }),
    });
    setNewPromoCode("");
    await loadDashboard(adminKey);
    showNotice("Code promo ajouté.");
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
    showNotice("Paramètres de livraison et paiement enregistrés.");
  };

  const handleUpdateZone = async (zone: AdminShippingZone) => {
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
      body: JSON.stringify({
        shippingZone: {
          governorate: zone.governorate,
          feeTnd: Number(zone.feeTnd),
          estimatedDays: zone.estimatedDays,
          isActive: zone.isActive,
        },
      }),
    });
    await loadDashboard(adminKey);
    showNotice(`Tarif mis à jour pour ${zone.governorate}.`);
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <form
          onSubmit={handleLogin}
          className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 text-center shadow-sm"
        >
          <Lock className="mx-auto h-10 w-10 text-[var(--accent-gold)]" />
          <h1 className="font-serif-display text-2xl font-medium">Back-Office Maison Fariha</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Saisissez votre clé d&apos;accès administrateur (par défaut : <code>fariha-admin-2026</code>)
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

  const totalRevenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + o.totalTnd, 0);
  const filteredProducts = products.filter(
    (p) =>
      p.nameFr.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoryNameFr.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* En-tête & Actions */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-display text-3xl font-medium">Administration Maison Fariha</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Contrôle complet : produits, prix, stocks, catégories, commandes, promos et livraison.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openNewProductModal}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
          >
            <Plus className="h-4 w-4" />
            Nouveau produit
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--bg-muted)]"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Déconnexion
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <p className="text-xs uppercase text-[var(--text-secondary)]">Commandes</p>
          <p className="font-serif-display mt-1 text-2xl font-medium">{orders.length}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <p className="text-xs uppercase text-[var(--text-secondary)]">Chiffre d&apos;affaires</p>
          <p className="font-serif-display mt-1 text-2xl font-medium">{formatTnd(totalRevenue)}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <p className="text-xs uppercase text-[var(--text-secondary)]">Produits</p>
          <p className="font-serif-display mt-1 text-2xl font-medium">{products.length}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <p className="text-xs uppercase text-[var(--text-secondary)]">Codes Promo Actifs</p>
          <p className="font-serif-display mt-1 text-2xl font-medium">
            {promos.filter((p) => p.isActive).length}
          </p>
        </div>
      </div>

      {feedback && (
        <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
          {feedback}
        </div>
      )}

      {/* Onglets */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "orders", label: `Commandes (${orders.length})`, icon: ShoppingCart },
          { id: "products", label: `Produits & Prix (${products.length})`, icon: Package },
          { id: "categories", label: `Catégories (${categories.length})`, icon: FolderTree },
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
                <th className="px-4 py-3">N° & Date</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Adresse de livraison</th>
                <th className="px-4 py-3">Articles</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-3">
                    <div className="font-semibold">{order.orderNumber}</div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {order.createdAt.slice(0, 10)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{order.customerName}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{order.customerPhone}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-medium">
                      {order.governorate} · {order.city}
                    </div>
                    <div className="text-[var(--text-secondary)]">{order.address}</div>
                    {order.note && <div className="italic text-amber-700">Note : {order.note}</div>}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {order.items.map((i) => (
                      <div key={i.id}>
                        {i.quantity}x {i.productName} ({i.variantSize}, {i.variantColor})
                      </div>
                    ))}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold">{formatTnd(order.totalTnd)}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {order.paymentMethod}
                      {order.promoCode ? ` · ${order.promoCode}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs font-medium"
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
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2">
              <Search className="h-4 w-4 text-[var(--text-secondary)]" />
              <input
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Filtrer par nom ou catégorie..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <button
              type="button"
              onClick={openNewProductModal}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-950"
            >
              <Plus className="h-4 w-4" />
              Ajouter un produit
            </button>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th className="px-4 py-3">Produit</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">Prix & Promo</th>
                  <th className="px-4 py-3">Stock & Variantes</th>
                  <th className="px-4 py-3">Visibilité</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredProducts.map((p) => {
                  const totalStock = p.variants.reduce((sum, v) => sum + v.stock, 0);
                  return (
                    <tr key={p.id}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0] ?? "/images/products/set-celine.svg"}
                            alt={p.nameFr}
                            className="h-12 w-10 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-medium">{p.nameFr}</div>
                            <div className="text-xs text-[var(--text-secondary)]">/{p.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs">{p.categoryNameFr}</td>
                      <td className="px-4 py-3">
                        <span className="font-semibold">{formatTnd(p.priceTnd)}</span>
                        {p.compareAtPriceTnd && (
                          <span className="ml-2 text-xs text-[var(--text-secondary)] line-through">
                            {formatTnd(p.compareAtPriceTnd)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <span className="font-medium">{totalStock} unités</span> ·{" "}
                        {p.variants.length} variante(s)
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            p.isActive !== false
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-neutral-200 text-neutral-600"
                          }`}
                        >
                          {p.isActive !== false ? "Actif" : "Archivé"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(p)}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium hover:bg-[var(--bg-muted)]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Modifier
                          </button>
                          {p.isActive !== false && (
                            <button
                              type="button"
                              onClick={() => handleArchiveProduct(p.id)}
                              aria-label="Archiver"
                              className="rounded-full p-1.5 text-[var(--text-secondary)] hover:text-red-500"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Contenu Onglet Catégories */}
      {activeTab === "categories" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateCategory}
            className="grid grid-cols-1 gap-3 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:grid-cols-3"
          >
            <h2 className="font-serif-display text-lg font-medium sm:col-span-3">
              Ajouter une catégorie
            </h2>
            <input
              required
              value={newCatNameFr}
              onChange={(e) => setNewCatNameFr(e.target.value)}
              placeholder="Nom FR (ex. Abayas) *"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              value={newCatNameAr}
              onChange={(e) => setNewCatNameAr(e.target.value)}
              placeholder="Nom AR"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              required
              value={newCatSlug}
              onChange={(e) => setNewCatSlug(e.target.value.toLowerCase())}
              placeholder="Slug (ex. abayas) *"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <input
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
              placeholder="Description courte"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm sm:col-span-2"
            />
            <input
              value={newCatImage}
              onChange={(e) => setNewCatImage(e.target.value)}
              placeholder="URL image"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-full bg-neutral-950 px-5 py-2 text-sm font-medium text-white sm:col-span-3 sm:justify-self-start dark:bg-neutral-100 dark:text-neutral-950"
            >
              Créer la catégorie
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {categories.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
              >
                <img src={c.image} alt={c.nameFr} className="h-14 w-12 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold">{c.nameFr}</p>
                  <p className="text-xs text-[var(--text-secondary)]">/{c.slug}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contenu Onglet Promos */}
      {activeTab === "promos" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreatePromo}
            className="flex flex-wrap items-end gap-3 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
          >
            <div>
              <label className="block text-[11px] uppercase text-[var(--text-secondary)]">Code</label>
              <input
                required
                value={newPromoCode}
                onChange={(e) => setNewPromoCode(e.target.value)}
                placeholder="ETE20"
                className="mt-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-sm uppercase"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase text-[var(--text-secondary)]">Type</label>
              <select
                value={newPromoType}
                onChange={(e) => setNewPromoType(e.target.value as "PERCENT" | "FIXED")}
                className="mt-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
              >
                <option value="PERCENT">Pourcentage (%)</option>
                <option value="FIXED">Montant fixe (DT)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase text-[var(--text-secondary)]">Valeur</label>
              <input
                type="number"
                required
                value={newPromoValue}
                onChange={(e) => setNewPromoValue(Number(e.target.value))}
                className="mt-1 w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase text-[var(--text-secondary)]">Min (DT)</label>
              <input
                type="number"
                value={newPromoMin}
                onChange={(e) => setNewPromoMin(Number(e.target.value))}
                className="mt-1 w-24 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm"
              />
            </div>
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
                    {promo.type === "PERCENT" ? `${promo.value}%` : formatTnd(promo.value)} · Min{" "}
                    {promo.minOrderTnd ? formatTnd(promo.minOrderTnd) : "0 DT"} ·{" "}
                    {promo.usageCount} util.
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
              Enregistrer paramètres globaux
            </button>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th className="px-4 py-3">Gouvernorat</th>
                  <th className="px-4 py-3">Zone</th>
                  <th className="px-4 py-3">Tarif (DT)</th>
                  <th className="px-4 py-3">Délai</th>
                  <th className="px-4 py-3">Actif</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {zones.map((z, idx) => (
                  <tr key={z.id}>
                    <td className="px-4 py-2.5 font-medium">{z.governorate}</td>
                    <td className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">{z.zoneName}</td>
                    <td className="px-4 py-2.5">
                      <input
                        type="number"
                        step="0.5"
                        value={z.feeTnd}
                        onChange={(e) =>
                          setZones((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, feeTnd: Number(e.target.value) } : item
                            )
                          )
                        }
                        className="w-20 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        value={z.estimatedDays}
                        onChange={(e) =>
                          setZones((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, estimatedDays: e.target.value } : item
                            )
                          )
                        }
                        className="w-24 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <input
                        type="checkbox"
                        checked={z.isActive}
                        onChange={(e) =>
                          setZones((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, isActive: e.target.checked } : item
                            )
                          )
                        }
                      />
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleUpdateZone(z)}
                        className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium hover:bg-[var(--bg-muted)]"
                      >
                        Enregistrer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modalOpen && (
        <AdminProductModal
          initialProduct={editingProduct}
          categories={categories}
          adminKey={adminKey}
          onClose={() => setModalOpen(false)}
          onSaved={async () => {
            await loadDashboard(adminKey);
            showNotice(editingProduct ? "Produit mis à jour." : "Nouveau produit créé.");
          }}
        />
      )}
    </div>
  );
}
