import { asc } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { categories } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { slugify } from "@/lib/slug";
import { categoryInputSchema } from "@/lib/validators";

export async function GET() {
  const db = ensureDbReady();
  const rows = db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.name))
    .all();
  return NextResponse.json({ categories: rows });
}

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = categoryInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const db = ensureDbReady();
  const stamp = new Date().toISOString();
  const id = randomUUID();
  const row = {
    id,
    name: parsed.data.name,
    slug: slugify(parsed.data.name),
    sortOrder: parsed.data.sortOrder ?? 0,
    createdAt: stamp,
    updatedAt: stamp,
  };
  db.insert(categories).values(row).run();
  return NextResponse.json({ category: row }, { status: 201 });
}
