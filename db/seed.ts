import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import path from "node:path";

import { getDb } from "./index";
import { runMigrations } from "./migrate";
import {
  alertRules,
  categories,
  items,
  listings,
  priceSnapshots,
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
  /** Retail/list reference; defaults to alert when Hayes gave one number. */
  referenceDollars: number;
  referenceSource: string;
  verified: boolean;
  movementType: "quartz" | "automatic" | null;
  variant: string | null;
  sizeNotes: string | null;
  caseDiameterMm: number | null;
  caseThicknessMm: number | null;
  shortLink: string;
  /** Placeholder listing prices by condition (null = no listings for that condition). */
  usedListing: { price: number; shipping: number } | null;
  newListing: { price: number; shipping: number } | null;
  /** Sparkline history (oldest → newest), dollars. Empty = no sparkline. */
  historyDollars: number[];
  lastCheckedHoursAgo: number;
  createdAt: string;
};

function referenceSourceFor(
  brand: string,
  verified: boolean,
): string {
  if (brand === "Tissot") {
    return verified ? "Tissot US list" : "Estimate (Tissot US list)";
  }
  if (brand === "Orient") {
    return verified ? "Orient USA" : "Estimate (Orient USA)";
  }
  if (brand === "Seiko") {
    return verified ? "Seiko boutique" : "Seiko estimate";
  }
  return verified ? "Retail list" : "Estimate (seed)";
}

const WATCHES: SeedWatch[] = [
  {
    name: "Seiko Essentials blue",
    brand: "Seiko",
    reference: "SUR309",
    notes: "dial: blue",
    roleTag: "Everyday",
    alertDollars: 175,
    referenceDollars: 175,
    referenceSource: referenceSourceFor("Seiko", true),
    verified: true,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 9.8,
    shortLink: "seikoboutique.com",
    usedListing: { price: 149, shipping: 12 },
    newListing: { price: 189, shipping: 0 },
    historyDollars: [195, 192, 188, 190, 189],
    lastCheckedHoursAgo: 3,
    createdAt: "2025-10-03T14:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 35mm blue",
    brand: "Tissot",
    reference: "T137.210.11.041.00",
    notes: "35mm; dial blue; quartz",
    roleTag: "Everyday",
    alertDollars: 350,
    referenceDollars: 350,
    referenceSource: referenceSourceFor("Tissot", true),
    verified: true,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "35mm",
    caseDiameterMm: 35,
    caseThicknessMm: 10.9,
    shortLink: "tissotwatches.com",
    usedListing: { price: 310, shipping: 15 },
    newListing: { price: 339, shipping: 0 },
    historyDollars: [345, 338, 330, 328, 325],
    lastCheckedHoursAgo: 5,
    createdAt: "2025-10-12T15:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 35mm green",
    brand: "Tissot",
    reference: "T137.210.11.091.00",
    notes: "35mm; dial green; quartz",
    roleTag: "Everyday",
    alertDollars: 350,
    referenceDollars: 350,
    referenceSource: referenceSourceFor("Tissot", true),
    verified: true,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "35mm",
    caseDiameterMm: 35,
    caseThicknessMm: 10.9,
    shortLink: "tissotwatches.com",
    usedListing: { price: 318, shipping: 12 },
    newListing: { price: 339, shipping: 0 },
    historyDollars: [350, 345, 342, 340, 339],
    lastCheckedHoursAgo: 2,
    createdAt: "2025-10-18T16:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 40mm blue",
    brand: "Tissot",
    reference: "T137.410.11.041.00",
    notes: "40mm; dial blue; quartz; verify",
    roleTag: "Everyday",
    alertDollars: 340,
    referenceDollars: 340,
    referenceSource: referenceSourceFor("Tissot", false),
    verified: false,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 10.9,
    shortLink: "tissotwatches.com",
    usedListing: { price: 285, shipping: 14 },
    newListing: { price: 329, shipping: 0 },
    historyDollars: [320, 310, 305, 302, 299],
    lastCheckedHoursAgo: 8,
    createdAt: "2025-11-02T12:00:00.000Z",
  },
  {
    name: "Tissot PRX Quartz 40mm green",
    brand: "Tissot",
    reference: "T137.410.11.091.00",
    notes: "40mm; dial green; quartz; verify",
    roleTag: "Everyday",
    alertDollars: 340,
    referenceDollars: 340,
    referenceSource: referenceSourceFor("Tissot", false),
    verified: false,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 10.9,
    shortLink: "tissotwatches.com",
    usedListing: { price: 300, shipping: 15 },
    newListing: null, // demonstrate "No listings." for New filter
    historyDollars: [330, 325, 320, 318, 315],
    lastCheckedHoursAgo: 12,
    createdAt: "2025-11-08T13:00:00.000Z",
  },
  {
    name: "Orient Bambino V5 on bracelet",
    brand: "Orient",
    reference: "RA-AC0005S10A",
    notes: "bracelet",
    roleTag: "Dress",
    alertDollars: 180,
    referenceDollars: 180,
    referenceSource: referenceSourceFor("Orient", true),
    verified: true,
    movementType: "automatic",
    variant: null,
    sizeNotes: "40.5mm",
    caseDiameterMm: 40.5,
    caseThicknessMm: 11.8,
    shortLink: "orientwatchusa.com",
    usedListing: { price: 145, shipping: 10 },
    newListing: { price: 165, shipping: 0 },
    historyDollars: [175, 170, 168, 166, 165],
    lastCheckedHoursAgo: 1,
    createdAt: "2025-11-20T17:00:00.000Z",
  },
  {
    name: "Seiko Presage Cocktail Time blue",
    brand: "Seiko",
    reference: "SRPB41",
    notes: "dial blue; verify size",
    roleTag: "Dress",
    alertDollars: 300,
    referenceDollars: 300,
    referenceSource: referenceSourceFor("Seiko", false),
    verified: false,
    movementType: "automatic",
    variant: "blue",
    sizeNotes: "40.5mm",
    caseDiameterMm: 40.5,
    caseThicknessMm: 11.8,
    shortLink: "seikoboutique.com",
    usedListing: { price: 265, shipping: 13 },
    newListing: { price: 310, shipping: 0 },
    historyDollars: [295, 288, 282, 280, 278],
    lastCheckedHoursAgo: 6,
    createdAt: "2025-12-01T10:00:00.000Z",
  },
  {
    name: "Tissot PR100 40mm blue",
    brand: "Tissot",
    reference: "T150.410.11.041.00",
    notes: "40mm; dial blue; verify",
    roleTag: "Dress",
    alertDollars: 280,
    referenceDollars: 280,
    referenceSource: referenceSourceFor("Tissot", false),
    verified: false,
    movementType: "quartz",
    variant: "blue",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 9.1,
    shortLink: "tissotwatches.com",
    usedListing: { price: 230, shipping: 12 },
    newListing: { price: 255, shipping: 0 },
    historyDollars: [270, 265, 260, 258, 255],
    lastCheckedHoursAgo: 4,
    createdAt: "2025-12-05T11:00:00.000Z",
  },
  {
    name: "Tissot PR100 40mm green",
    brand: "Tissot",
    reference: "T150.410.11.091.00",
    notes: "40mm; dial green; verify",
    roleTag: "Dress",
    alertDollars: 280,
    referenceDollars: 280,
    referenceSource: referenceSourceFor("Tissot", false),
    verified: false,
    movementType: "quartz",
    variant: "green",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 9.1,
    shortLink: "tissotwatches.com",
    usedListing: { price: 235, shipping: 14 },
    newListing: { price: 268, shipping: 0 },
    historyDollars: [275, 265, 255, 252, 249],
    lastCheckedHoursAgo: 9,
    createdAt: "2025-12-08T12:00:00.000Z",
  },
  {
    name: "Orient Kamasu",
    brand: "Orient",
    reference: "RA-AA0003R39B",
    notes: "red dial; verify other dials",
    roleTag: "Sport",
    alertDollars: 290,
    referenceDollars: 290,
    referenceSource: referenceSourceFor("Orient", false),
    verified: false,
    movementType: "automatic",
    variant: "red",
    sizeNotes: "41.8mm",
    caseDiameterMm: 41.8,
    caseThicknessMm: 13.4,
    shortLink: "orientwatchusa.com",
    usedListing: null,
    newListing: { price: 270, shipping: 0 },
    historyDollars: [285, 280, 275, 272, 270],
    lastCheckedHoursAgo: 7,
    createdAt: "2025-12-12T14:00:00.000Z",
  },
  {
    name: "Tissot Seastar 1000 Quartz 40mm black",
    brand: "Tissot",
    reference: "T120.410.11.051.00",
    notes: "40mm; dial black; quartz",
    roleTag: "Sport",
    alertDollars: 350,
    referenceDollars: 350,
    referenceSource: referenceSourceFor("Tissot", true),
    verified: true,
    movementType: "quartz",
    variant: "black",
    sizeNotes: "40mm",
    caseDiameterMm: 40,
    caseThicknessMm: 11.2,
    shortLink: "tissotwatches.com",
    usedListing: { price: 315, shipping: 14 },
    newListing: { price: 345, shipping: 0 },
    historyDollars: [350, 340, 335, 332, 329],
    lastCheckedHoursAgo: 2,
    createdAt: "2025-12-15T15:00:00.000Z",
  },
];

function dollarsToCents(dollars: number) {
  return Math.round(dollars * 100);
}

function nowIso() {
  return new Date().toISOString();
}

function hoursAgoIso(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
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
    db.delete(priceSnapshots).run();
    db.delete(listings).run();
    db.delete(alertRules).run();
    db.delete(searchQueries).run();
    db.delete(items).run();
    db.delete(categories).run();
    db.delete(settings).run();
  }

  const stamp = nowIso();
  const categoryId = randomUUID();
  const referenceDate = "2026-12-16T18:00:00.000Z";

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
    const referenceCents = dollarsToCents(watch.referenceDollars);
    const lastCheckedAt = hoursAgoIso(watch.lastCheckedHoursAgo);

    const dialImage =
      watch.variant === "blue" ||
      watch.variant === "green" ||
      watch.variant === "red" ||
      watch.variant === "black"
        ? `/watches/${watch.variant}.svg`
        : "/watches/placeholder.svg";

    const placeholderBest =
      watch.usedListing?.price ??
      watch.newListing?.price ??
      watch.referenceDollars;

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
        caseDiameterMm: watch.caseDiameterMm,
        caseThicknessMm: watch.caseThicknessMm,
        imageUrl: dialImage,
        shortLink: watch.shortLink,
        alertPriceCents: alertCents,
        referencePriceCents: referenceCents,
        referencePriceSource: watch.referenceSource,
        referencePriceDate: referenceDate,
        lastCheckedAt,
        placeholderBestPriceCents: dollarsToCents(placeholderBest),
        conditionBadge: watch.usedListing
          ? "Used"
          : watch.newListing
            ? "New"
            : null,
        isDeal: placeholderBest < watch.referenceDollars * 0.95,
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

    const listingSeeds: {
      condition: "Used" | "New";
      price: number;
      shipping: number;
    }[] = [];
    if (watch.usedListing) {
      listingSeeds.push({ condition: "Used", ...watch.usedListing });
    }
    if (watch.newListing) {
      listingSeeds.push({ condition: "New", ...watch.newListing });
    }

    for (const listing of listingSeeds) {
      const listingId = randomUUID();
      db.insert(listings)
        .values({
          id: listingId,
          itemId,
          source: "placeholder",
          externalId: `${watch.reference}-${listing.condition}`.toLowerCase(),
          title: `${watch.brand} ${watch.reference} (${listing.condition})`,
          url: `https://example.com/${watch.reference}`,
          priceCents: dollarsToCents(listing.price),
          currency: "USD",
          condition: listing.condition,
          sellerRating: 99.2,
          shippingCents: dollarsToCents(listing.shipping),
          isDeal: listing.price + listing.shipping < watch.referenceDollars,
          scrapedAt: lastCheckedAt,
          rawJson: null,
        })
        .run();
    }

    watch.historyDollars.forEach((dollars, index) => {
      const hoursBack =
        (watch.historyDollars.length - 1 - index) * 24 +
        watch.lastCheckedHoursAgo;
      db.insert(priceSnapshots)
        .values({
          id: randomUUID(),
          itemId,
          listingId: null,
          priceCents: dollarsToCents(dollars),
          currency: "USD",
          source: "placeholder",
          capturedAt: hoursAgoIso(hoursBack),
        })
        .run();
    });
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
