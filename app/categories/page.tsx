import Link from "next/link";

import { CategoriesManager } from "@/components/categories/CategoriesManager";
import { getCategories, getGalleryItems } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function CategoriesPage() {
  const categories = getCategories();
  const items = getGalleryItems();
  const counts = Object.fromEntries(
    categories.map((category) => [
      category.id,
      items.filter((item) => item.categoryId === category.id).length,
    ]),
  );

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="text-sm font-medium text-[var(--espresso-muted)] hover:text-[var(--espresso)]"
      >
        ← Back to wishlist
      </Link>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--espresso)]">
        Categories
      </h1>
      <p className="mt-2 text-sm text-[var(--espresso-muted)]">
        Create, rename, or delete categories. Delete is blocked while items
        remain.
      </p>
      <div className="mt-6">
        <CategoriesManager categories={categories} itemCounts={counts} />
      </div>
    </main>
  );
}
