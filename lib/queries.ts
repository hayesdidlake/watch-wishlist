import { asc, eq } from "drizzle-orm";

import { ensureDbReady } from "@/lib/db-ready";
import {
  adapterRuns,
  categories,
  items,
  listings,
  priceSnapshots,
  settings,
  type Category,
  type Item,
} from "@/db/schema";

export type GalleryListing = {
  id: string;
  priceCents: number;
  shippingCents: number | null;
  condition: string | null;
  isDeal: boolean;
  url: string | null;
};

export type GalleryItem = Item & {
  categoryName: string;
  listings: GalleryListing[];
  priceHistoryCents: number[];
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
      pageTitle: "Watch Wishlist",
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

  const allListings = db.select().from(listings).all();
  const allSnapshots = db
    .select()
    .from(priceSnapshots)
    .orderBy(asc(priceSnapshots.capturedAt))
    .all();

  return rows.map((row) => {
    const itemListings = allListings
      .filter((l) => l.itemId === row.item.id)
      .map((l) => ({
        id: l.id,
        priceCents: l.priceCents,
        shippingCents: l.shippingCents,
        condition: l.condition,
        isDeal: l.isDeal,
        url: l.url,
      }));
    const history = allSnapshots
      .filter((s) => s.itemId === row.item.id)
      .map((s) => s.priceCents);

    return {
      ...row.item,
      categoryName: row.categoryName,
      listings: itemListings,
      priceHistoryCents: history,
    };
  });
}

function notArchived(item: GalleryItem) {
  return item.archivedAt == null;
}

export function getItemById(id: string): GalleryItem | undefined {
  return getGalleryItems().find((item) => item.id === id);
}

export function getBoughtItems(): GalleryItem[] {
  return getGalleryItems().filter(
    (item) => item.status === "bought" && notArchived(item),
  );
}

export function getCategories(): Category[] {
  const db = ensureDbReady();
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.name))
    .all();
}

export function getWantedItems(): GalleryItem[] {
  return getGalleryItems().filter(
    (item) => item.status !== "bought" && notArchived(item),
  );
}

export function hasRealAdapterRun(): boolean {
  const db = ensureDbReady();
  const rows = db.select().from(adapterRuns).all();
  return rows.some(
    (run) =>
      run.status === "ok" &&
      run.adapter !== "placeholder" &&
      run.adapter !== "demo",
  );
}
