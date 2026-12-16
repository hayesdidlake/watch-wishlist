"use client";

import Link from "next/link";
import { useState } from "react";

import { CategoryForm } from "@/components/categories/CategoryForm";
import {
  ItemForm,
  ItemFormFooter,
} from "@/components/items/ItemForm";
import { BookmarkIcon, GiftIcon, SparklesIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import type { Category } from "@/db/schema";
import { formatUsdFromCents } from "@/lib/money";
import type { GalleryItem } from "@/lib/queries";

export function Sidebar({
  bought,
  categories,
}: {
  bought: GalleryItem[];
  categories: Category[];
}) {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [itemOpen, setItemOpen] = useState(false);

  return (
    <>
      <aside className="animate-fade-up flex w-full flex-col gap-4 lg:w-[280px] lg:shrink-0 [animation-delay:140ms]">
        <section className="soft-card p-4">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-soft)]">
            Databases
          </h2>
          <ul className="space-y-2">
            <li>
              <Link
                href="/categories"
                className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium transition-colors hover:bg-[var(--parchment-soft)]"
              >
                <BookmarkIcon className="h-4 w-4 text-[var(--espresso)]" />
                Categories
              </Link>
            </li>
            <li>
              <a
                href="#gallery"
                className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium transition-colors hover:bg-[var(--parchment-soft)]"
              >
                <GiftIcon className="h-4 w-4 text-[var(--espresso)]" />
                Items
              </a>
            </li>
          </ul>
        </section>

        <section className="soft-card p-4">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-soft)]">
            Quick Actions
          </h2>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="pill w-full justify-center"
              onClick={() => setCategoryOpen(true)}
            >
              + New Category
            </button>
            <button
              type="button"
              className="pill w-full justify-center"
              onClick={() => setItemOpen(true)}
            >
              + New Item
            </button>
          </div>
        </section>

        <section className="soft-card p-4">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-soft)]">
            Bought
          </h2>
          <div className="pill mb-3 inline-flex">
            <SparklesIcon />
            Bought
          </div>
          {bought.length === 0 ? (
            <p className="text-sm font-medium text-[var(--espresso-soft)]">
              No purchases yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {bought.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/items/${item.id}`}
                    className="flex items-center justify-between gap-2 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-[var(--parchment-soft)]"
                  >
                    <span className="truncate font-medium">{item.name}</span>
                    <span className="shrink-0 font-semibold tabular-nums text-[var(--espresso-soft)]">
                      {formatUsdFromCents(item.pricePaidCents)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </aside>

      <Modal
        open={categoryOpen}
        title="New category"
        onClose={() => setCategoryOpen(false)}
      >
        <CategoryForm onDone={() => setCategoryOpen(false)} />
      </Modal>

      <Modal
        open={itemOpen}
        title="New item"
        onClose={() => setItemOpen(false)}
        wide
        footer={<ItemFormFooter formId="new-item-form" label="Create item" />}
      >
        <ItemForm
          categories={categories}
          onDone={() => setItemOpen(false)}
          footerSlot
        />
      </Modal>
    </>
  );
}
