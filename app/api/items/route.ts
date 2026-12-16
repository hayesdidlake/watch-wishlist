import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { alertRules, categories, items, searchQueries } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { itemInputSchema, toItemDbFields } from "@/lib/validators";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = itemInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const db = ensureDbReady();
  const category = db
    .select()
    .from(categories)
    .where(eq(categories.id, parsed.data.categoryId))
    .get();
  if (!category) {
    return NextResponse.json({ error: "Category not found" }, { status: 400 });
  }

  const stamp = new Date().toISOString();
  const id = randomUUID();
  const fields = toItemDbFields(parsed.data);

  db.insert(items)
    .values({
      id,
      ...fields,
      priority: false,
      archivedAt: null,
      lastCheckedAt: null,
      placeholderBestPriceCents: null,
      conditionBadge: null,
      isDeal: false,
      pricePaidCents: null,
      boughtAt: null,
      createdAt: stamp,
      updatedAt: stamp,
    })
    .run();

  if (fields.brand && fields.reference) {
    db.insert(searchQueries)
      .values({
        id: randomUUID(),
        itemId: id,
        query: `${fields.brand} ${fields.reference}`,
        source: "ebay",
        active: true,
        createdAt: stamp,
      })
      .run();
  }

  if (fields.alertPriceCents != null) {
    db.insert(alertRules)
      .values({
        id: randomUUID(),
        itemId: id,
        maxPriceCents: fields.alertPriceCents,
        currency: "USD",
        enabled: true,
        createdAt: stamp,
        updatedAt: stamp,
      })
      .run();
  }

  const item = db.select().from(items).where(eq(items.id, id)).get();
  return NextResponse.json({ item }, { status: 201 });
}
