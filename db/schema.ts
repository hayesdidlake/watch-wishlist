import { relations } from "drizzle-orm";
import {
  integer,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

/** ISO-8601 timestamps as text for portability across SQLite/Postgres. */
const timestamps = {
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
};

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const items = sqliteTable("items", {
  id: text("id").primaryKey(),
  categoryId: text("category_id")
    .notNull()
    .references(() => categories.id),
  name: text("name").notNull(),
  brand: text("brand"),
  reference: text("reference"),
  notes: text("notes"),
  roleTag: text("role_tag"), // Everyday | Dress | Sport
  status: text("status").notNull().default("wanted"), // wanted | watching | bought
  verified: integer("verified", { mode: "boolean" }).notNull().default(true),
  priority: integer("priority", { mode: "boolean" }).notNull().default(false),
  archivedAt: text("archived_at"),
  movementType: text("movement_type"), // quartz | automatic | unknown
  variant: text("variant"),
  sizeNotes: text("size_notes"),
  /** Case size for gallery chip (mm). */
  caseDiameterMm: real("case_diameter_mm"),
  caseThicknessMm: real("case_thickness_mm"),
  imageUrl: text("image_url"),
  /** Derived from best listing domain when available; not user-edited. */
  shortLink: text("short_link"),
  /** Starting alert / target price in USD cents (notifications + detail edit). */
  alertPriceCents: integer("alert_price_cents"),
  /** Retail/list reference price in USD cents (required on create). ≠ alert. */
  referencePriceCents: integer("reference_price_cents").notNull(),
  referencePriceSource: text("reference_price_source").notNull(),
  referencePriceDate: text("reference_price_date").notNull(),
  /** Last price-check timestamp (ISO). */
  lastCheckedAt: text("last_checked_at"),
  /** Phase 1 placeholder gallery price in USD cents (legacy fallback). */
  placeholderBestPriceCents: integer("placeholder_best_price_cents"),
  conditionBadge: text("condition_badge"), // Used | New
  isDeal: integer("is_deal", { mode: "boolean" }).notNull().default(false),
  pricePaidCents: integer("price_paid_cents"),
  boughtAt: text("bought_at"),
  ...timestamps,
});

export const searchQueries = sqliteTable("search_queries", {
  id: text("id").primaryKey(),
  itemId: text("item_id")
    .notNull()
    .references(() => items.id),
  query: text("query").notNull(),
  source: text("source"), // ebay | serpapi | manual | ...
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull(),
});

export const listings = sqliteTable(
  "listings",
  {
    id: text("id").primaryKey(),
    itemId: text("item_id")
      .notNull()
      .references(() => items.id),
    source: text("source").notNull(),
    externalId: text("external_id"),
    title: text("title").notNull(),
    url: text("url"),
    priceCents: integer("price_cents").notNull(),
    currency: text("currency").notNull().default("USD"),
    condition: text("condition"),
    sellerRating: real("seller_rating"),
    shippingCents: integer("shipping_cents"),
    isDeal: integer("is_deal", { mode: "boolean" }).notNull().default(false),
    scrapedAt: text("scraped_at").notNull(),
    rawJson: text("raw_json"),
  },
  (table) => [
    uniqueIndex("listings_source_external_idx").on(
      table.source,
      table.externalId,
    ),
  ],
);

export const priceSnapshots = sqliteTable("price_snapshots", {
  id: text("id").primaryKey(),
  itemId: text("item_id")
    .notNull()
    .references(() => items.id),
  listingId: text("listing_id").references(() => listings.id),
  priceCents: integer("price_cents").notNull(),
  currency: text("currency").notNull().default("USD"),
  source: text("source"),
  capturedAt: text("captured_at").notNull(),
});

export const alertRules = sqliteTable("alert_rules", {
  id: text("id").primaryKey(),
  itemId: text("item_id")
    .notNull()
    .references(() => items.id),
  maxPriceCents: integer("max_price_cents").notNull(),
  currency: text("currency").notNull().default("USD"),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  ...timestamps,
});

export const notificationLogs = sqliteTable("notification_logs", {
  id: text("id").primaryKey(),
  itemId: text("item_id").references(() => items.id),
  listingId: text("listing_id").references(() => listings.id),
  channel: text("channel").notNull(),
  dedupeKey: text("dedupe_key").notNull(),
  sentAt: text("sent_at").notNull(),
  payload: text("payload"),
});

export const settings = sqliteTable("settings", {
  id: text("id").primaryKey(), // singleton row, e.g. "default"
  pageTitle: text("page_title").notNull().default("Wishlist"),
  bannerImageUrl: text("banner_image_url"),
  sourcesJson: text("sources_json").notNull().default("{}"),
  cadenceHours: integer("cadence_hours").notNull().default(6),
  notifyChannel: text("notify_channel").notNull().default("ntfy"),
  minSellerRating: real("min_seller_rating"),
  updatedAt: text("updated_at").notNull(),
});

export const adapterRuns = sqliteTable("adapter_runs", {
  id: text("id").primaryKey(),
  adapter: text("adapter").notNull(),
  status: text("status").notNull(), // running | ok | error
  startedAt: text("started_at").notNull(),
  finishedAt: text("finished_at"),
  error: text("error"),
  itemsChecked: integer("items_checked").notNull().default(0),
  listingsFound: integer("listings_found").notNull().default(0),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  items: many(items),
}));

export const itemsRelations = relations(items, ({ one, many }) => ({
  category: one(categories, {
    fields: [items.categoryId],
    references: [categories.id],
  }),
  searchQueries: many(searchQueries),
  listings: many(listings),
  priceSnapshots: many(priceSnapshots),
  alertRules: many(alertRules),
}));

export const searchQueriesRelations = relations(searchQueries, ({ one }) => ({
  item: one(items, {
    fields: [searchQueries.itemId],
    references: [items.id],
  }),
}));

export const listingsRelations = relations(listings, ({ one, many }) => ({
  item: one(items, {
    fields: [listings.itemId],
    references: [items.id],
  }),
  priceSnapshots: many(priceSnapshots),
}));

export const priceSnapshotsRelations = relations(priceSnapshots, ({ one }) => ({
  item: one(items, {
    fields: [priceSnapshots.itemId],
    references: [items.id],
  }),
  listing: one(listings, {
    fields: [priceSnapshots.listingId],
    references: [listings.id],
  }),
}));

export const alertRulesRelations = relations(alertRules, ({ one }) => ({
  item: one(items, {
    fields: [alertRules.itemId],
    references: [items.id],
  }),
}));

export type Category = typeof categories.$inferSelect;
export type Item = typeof items.$inferSelect;
export type Settings = typeof settings.$inferSelect;
