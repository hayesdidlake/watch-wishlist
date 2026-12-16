"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { CategoryForm } from "@/components/categories/CategoryForm";
import { Modal } from "@/components/ui/Modal";
import type { Category } from "@/db/schema";

export function CategoriesManager({
  categories,
  itemCounts,
}: {
  categories: Category[];
  itemCounts: Record<string, number>;
}) {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onDelete(category: Category) {
    if (!window.confirm(`Delete category “${category.name}”?`)) return;
    setError(null);
    const res = await fetch(`/api/categories/${category.id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(data?.error ?? "Could not delete category");
      return;
    }
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <button type="button" className="pill" onClick={() => setCreateOpen(true)}>
        + New Category
      </button>
      {error ? (
        <p className="text-sm text-[var(--vs-higher)]" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="space-y-3">
        {categories.map((category) => (
          <li
            key={category.id}
            className="soft-card flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <p className="font-semibold text-[var(--espresso)]">
                {category.name}
              </p>
              <p className="text-sm text-[var(--espresso-muted)]">
                {itemCounts[category.id] ?? 0} items · {category.slug}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="pill"
                onClick={() => setEditing(category)}
              >
                Edit
              </button>
              <button
                type="button"
                className="pill !bg-[rgba(161,90,74,0.12)] text-[var(--vs-higher)]"
                onClick={() => void onDelete(category)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal
        open={createOpen}
        title="New category"
        onClose={() => setCreateOpen(false)}
      >
        <CategoryForm onDone={() => setCreateOpen(false)} />
      </Modal>

      <Modal
        open={Boolean(editing)}
        title="Edit category"
        onClose={() => setEditing(null)}
      >
        {editing ? (
          <CategoryForm
            initial={editing}
            onDone={() => setEditing(null)}
          />
        ) : null}
      </Modal>
    </div>
  );
}
