import { asc, eq } from "drizzle-orm";

import { ensureDbReady } from "@/lib/db-ready";
import { categories, items, settings, type Item } from "@/db/schema";

export type GalleryItem = Item & {
  categoryName: string;
};

export function getSettings() {
  const db = ensureDbReady();
  const row = db
    .select()
    .from(settings)
    .where(eq(settings.id, "default"))
    .get();
  return (
    row ?? {
      id: "default",
      pageTitle: "Wishlist",
      bannerImageUrl: "/banner-placeholder.svg",
      sourcesJson: "{}",
      cadenceHours: 6,
      notifyChannel: "ntfy",
      minSellerRating: null,
      updatedAt: new Date().toISOString(),
    }
  );
}

export function getGalleryItems(): GalleryItem[] {
  const db = ensureDbReady();
  const rows = db
    .select({
      item: items,
      categoryName: categories.name,
    })
    .from(items)
    .innerJoin(categories, eq(items.categoryId, categories.id))
    .orderBy(asc(items.createdAt))
    .all();

  return rows.map((row) => ({
    ...row.item,
    categoryName: row.categoryName,
  }));
}

export function getItemById(id: string): GalleryItem | undefined {
  const db = ensureDbReady();
  const row = db
    .select({
      item: items,
      categoryName: categories.name,
    })
    .from(items)
    .innerJoin(categories, eq(items.categoryId, categories.id))
    .where(eq(items.id, id))
    .get();

  if (!row) return undefined;
  return { ...row.item, categoryName: row.categoryName };
}

export function getBoughtItems(): GalleryItem[] {
  return getGalleryItems().filter((item) => item.status === "bought");
}
