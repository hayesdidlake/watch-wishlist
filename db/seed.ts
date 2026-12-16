import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import path from "node:path";

import { getDb } from "./index";
import { runMigrations } from "./migrate";
import {
  alertRules,
  categories,
  items,
  searchQueries,
  settings,
} from "./schema";

type SeedWatch = {
  name: string;
  brand: string;
  reference: string;
  notes: string;
  roleTag: "Everyday" | "Dress" | "Sport";
  alertDollars: number;
  verified: boolean;
  movementType: "quartz" | "automatic" | null;
  variant: string | null;
  sizeNotes: string | null;
  shortLink: string;
  placeholderBestDollars: number;
  conditionBadge: "Used" | "New";
  isDeal: boolean;
  /** Spread created dates across months for By Month view. */
  createdAt: string;
};

const WATCHES: SeedWatch[] = [
  {
    name: "Seiko Essentials blue",
    brand: "Seiko",
    reference: "SUR309",
    notes: "dial: blue",
    roleTag: "Everyday",
    alertDollars: 175,
    verified: true,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: null,
    shortLink: "seikoboutique.com",
    placeholderBestDollars: 189,
    conditionBadge: "New",
    isDeal: false,
    createdAt: "2025-10-03T14:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 35mm blue",
    brand: "Tissot",
    reference: "T137.210.11.041.00",
    notes: "35mm; dial blue; quartz",
    roleTag: "Everyday",
    alertDollars: 350,
    verified: true,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "35mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 325,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-10-12T15:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 35mm green",
    brand: "Tissot",
    reference: "T137.210.11.091.00",
    notes: "35mm; dial green; quartz",
    roleTag: "Everyday",
    alertDollars: 350,
    verified: true,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "35mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 339,
    conditionBadge: "New",
    isDeal: false,
    createdAt: "2025-10-18T16:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 40mm blue",
    brand: "Tissot",
    reference: "T137.410.11.041.00",
    notes: "40mm; dial blue; quartz; verify",
    roleTag: "Everyday",
    alertDollars: 340,
    verified: false,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "40mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 299,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-11-02T12:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 40mm green",
    brand: "Tissot",
    reference: "T137.410.11.091.00",
    notes: "40mm; dial green; quartz; verify",
    roleTag: "Everyday",
    alertDollars: 340,
    verified: false,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "40mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 315,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-11-08T13:00:00.000Z",
  },
  {
    name: "Orient Bambino V5 on bracelet",
    brand: "Orient",
    reference: "RA-AC0005S10A",
    notes: "bracelet",
    roleTag: "Dress",
    alertDollars: 180,
    verified: true,
    movementType: "automatic",
    variant: null,
    sizeNotes: null,
    shortLink: "orientwatchusa.com",
    placeholderBestDollars: 165,
    conditionBadge: "New",
    isDeal: true,
    createdAt: "2025-11-20T17:00:00.000Z",
  },
  {
    name: "Seiko Presage Cocktail Time blue",
    brand: "Seiko",
    reference: "SRPB41",
    notes: "dial blue; verify size",
    roleTag: "Dress",
    alertDollars: 300,
    verified: false,
    movementType: "automatic",
    variant: "blue",
    sizeNotes: null,
    shortLink: "seikoboutique.com",
    placeholderBestDollars: 278,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-12-01T10:00:00.000Z",
  },
  {
    name: "Tissot PR100 40mm blue",
    brand: "Tissot",
    reference: "T150.410.11.041.00",
    notes: "40mm; dial blue; verify",
    roleTag: "Dress",
    alertDollars: 280,
    verified: false,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "40mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 255,
    conditionBadge: "New",
    isDeal: false,
    createdAt: "2025-12-05T11:00:00.000Z",
  },
  {
    name: "Tissot PR100 40mm green",
    brand: "Tissot",
    reference: "T150.410.11.091.00",
    notes: "40mm; dial green; verify",
    roleTag: "Dress",
    alertDollars: 280,
    verified: false,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "40mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 249,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-12-08T12:00:00.000Z",
  },
  {
    name: "Orient Kamasu",
    brand: "Orient",
    reference: "RA-AA0003R39B",
    notes: "red dial; verify other dials",
    roleTag: "Sport",
    alertDollars: 290,
    verified: false,
    movementType: "automatic",
    variant: "red",
    sizeNotes: null,
    shortLink: "orientwatchusa.com",
    placeholderBestDollars: 270,
    conditionBadge: "New",
    isDeal: false,
    createdAt: "2025-12-12T14:00:00.000Z",
  },
  {
    name: "Tissot Seastar 1000 Quartz 40mm black",
    brand: "Tissot",
    reference: "T120.410.11.051.00",
    notes: "40mm; dial black; quartz",
    roleTag: "Sport",
    alertDollars: 350,
    verified: true,
    movementType: "quartz",
    variant: "black",
    sizeNotes: "40mm",
    shortLink: "tissotwatches.com",
    placeholderBestDollars: 329,
    conditionBadge: "Used",
    isDeal: true,
    createdAt: "2025-12-15T15:00:00.000Z",
  },
];

function dollarsToCents(dollars: number) {
  return Math.round(dollars * 100);
}

function nowIso() {
  return new Date().toISOString();
}

export function seedDatabase({ force = false }: { force?: boolean } = {}) {
  runMigrations();
  const db = getDb();

  const existing = db.select().from(categories).all();
  if (existing.length > 0 && !force) {
    console.log("Database already seeded; skipping (pass --force to reseed).");
    return;
  }

  if (force) {
    db.delete(alertRules).run();
    db.delete(searchQueries).run();
    db.delete(items).run();
    db.delete(categories).run();
    db.delete(settings).run();
  }

  const stamp = nowIso();
  const categoryId = randomUUID();

  db.insert(categories)
    .values({
      id: categoryId,
      name: "Watches",
      slug: "watches",
      sortOrder: 0,
      createdAt: stamp,
      updatedAt: stamp,
    })
    .run();

  for (const watch of WATCHES) {
    const itemId = randomUUID();
    const alertCents = dollarsToCents(watch.alertDollars);

    const dialImage =
      watch.variant === "blue" ||
      watch.variant === "green" ||
      watch.variant === "red" ||
      watch.variant === "black"
        ? `/watches/${watch.variant}.svg`
        : "/watches/placeholder.svg";

    db.insert(items)
      .values({
        id: itemId,
        categoryId,
        name: watch.name,
        brand: watch.brand,
        reference: watch.reference,
        notes: watch.notes,
        roleTag: watch.roleTag,
        status: "wanted",
        verified: watch.verified,
        movementType: watch.movementType,
        variant: watch.variant,
        sizeNotes: watch.sizeNotes,
        imageUrl: dialImage,
        shortLink: watch.shortLink,
        alertPriceCents: alertCents,
        placeholderBestPriceCents: dollarsToCents(watch.placeholderBestDollars),
        conditionBadge: watch.conditionBadge,
        isDeal: watch.isDeal,
        createdAt: watch.createdAt,
        updatedAt: stamp,
      })
      .run();

    db.insert(searchQueries)
      .values({
        id: randomUUID(),
        itemId,
        query: `${watch.brand} ${watch.reference}`,
        source: "ebay",
        active: true,
        createdAt: stamp,
      })
      .run();

    db.insert(alertRules)
      .values({
        id: randomUUID(),
        itemId,
        maxPriceCents: alertCents,
        currency: "USD",
        enabled: true,
        createdAt: stamp,
        updatedAt: stamp,
      })
      .run();
  }

  const existingSettings = db
    .select()
    .from(settings)
    .where(eq(settings.id, "default"))
    .all();

  if (existingSettings.length === 0 || force) {
    if (force) {
      db.delete(settings).run();
    }
    db.insert(settings)
      .values({
        id: "default",
        pageTitle: "Wishlist",
        bannerImageUrl: "/banner-placeholder.svg",
        sourcesJson: JSON.stringify({
          ebay: true,
          serpapi: false,
          amazon: false,
        }),
        cadenceHours: 6,
        notifyChannel: "ntfy",
        minSellerRating: 98,
        updatedAt: stamp,
      })
      .run();
  }

  console.log(`Seeded Watches category with ${WATCHES.length} items.`);
}

const isDirectRun =
  process.argv[1]?.includes(`${path.sep}db${path.sep}seed.ts`) ||
  process.argv[1]?.endsWith("db/seed.ts");

if (isDirectRun) {
  const args = process.argv.slice(2);
  seedDatabase({ force: args.includes("--force") });
}
