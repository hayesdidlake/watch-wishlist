import { count, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { categories, items } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { slugify } from "@/lib/slug";
import { categoryInputSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json().catch(() => null);
  const parsed = categoryInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const db = ensureDbReady();
  const existing = db.select().from(categories).where(eq(categories.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const stamp = new Date().toISOString();
  db.update(categories)
    .set({
      name: parsed.data.name,
      slug: slugify(parsed.data.name),
      sortOrder: parsed.data.sortOrder ?? existing.sortOrder,
      updatedAt: stamp,
    })
    .where(eq(categories.id, id))
    .run();

  const updated = db.select().from(categories).where(eq(categories.id, id)).get();
  return NextResponse.json({ category: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const db = ensureDbReady();
  const existing = db.select().from(categories).where(eq(categories.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const itemCount = db
    .select({ value: count() })
    .from(items)
    .where(eq(items.categoryId, id))
    .get()?.value;

  if ((itemCount ?? 0) > 0) {
    return NextResponse.json(
      { error: "Category still has items. Move or delete them first." },
      { status: 409 },
    );
  }

  db.delete(categories).where(eq(categories.id, id)).run();
  return NextResponse.json({ ok: true });
}
