import Link from "next/link";
import type { Metadata } from "next";
import { getCategories } from "@/lib/store-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catégories",
  description: "Explorez nos catégories : Vestes, Sets, Pyjamas, Burkinis, Importation et Nouveautés.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          Univers Maison Fariha
        </p>
        <h1 className="font-serif-display mt-1 text-3xl font-medium sm:text-4xl">
          Toutes nos catégories
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="group overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-muted)]">
              <img
                src={cat.image}
                alt={cat.nameFr}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h2 className="font-serif-display text-xl font-medium">{cat.nameFr}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{cat.descriptionFr}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
