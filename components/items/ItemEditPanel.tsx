"use client";

import { useState } from "react";

import { ItemForm } from "@/components/items/ItemForm";
import type { Category } from "@/db/schema";
import type { GalleryItem } from "@/lib/queries";

export function ItemEditPanel({
  item,
  categories,
}: {
  item: GalleryItem;
  categories: Category[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <button type="button" className="pill" onClick={() => setOpen((v) => !v)}>
        {open ? "Hide edit form" : "Edit item"}
      </button>
      {open ? (
        <div className="rounded-xl border border-[var(--card-border)] p-4">
          <ItemForm
            categories={categories}
            initial={item}
            onDone={() => setOpen(false)}
          />
        </div>
      ) : null}
    </div>
  );
}
