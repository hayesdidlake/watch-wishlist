import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import {
  alertRules,
  categories,
  items,
  listings,
  notificationLogs,
  priceSnapshots,
  searchQueries,
} from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { itemInputSchema, toItemDbFields } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json().catch(() => null);
  const parsed = itemInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const db = ensureDbReady();
  const existing = db.select().from(items).where(eq(items.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const category = db
    .select()
    .from(categories)
    .where(eq(categories.id, parsed.data.categoryId))
    .get();
  if (!category) {
    return NextResponse.json({ error: "Category not found" }, { status: 400 });
  }

  const fields = toItemDbFields(parsed.data);
  const stamp = new Date().toISOString();

  db.update(items)
    .set({
      ...fields,
      updatedAt: stamp,
    })
    .where(eq(items.id, id))
    .run();

  const item = db.select().from(items).where(eq(items.id, id)).get();
  return NextResponse.json({ item });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const db = ensureDbReady();
  const existing = db.select().from(items).where(eq(items.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  db.delete(notificationLogs).where(eq(notificationLogs.itemId, id)).run();
  db.delete(priceSnapshots).where(eq(priceSnapshots.itemId, id)).run();
  db.delete(listings).where(eq(listings.itemId, id)).run();
  db.delete(alertRules).where(eq(alertRules.itemId, id)).run();
  db.delete(searchQueries).where(eq(searchQueries.itemId, id)).run();
  db.delete(items).where(eq(items.id, id)).run();

  return NextResponse.json({ ok: true });
}
