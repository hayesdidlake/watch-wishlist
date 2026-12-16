import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

import { items } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";

const schema = z.object({
  archived: z.boolean(),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const db = ensureDbReady();
  const existing = db.select().from(items).where(eq(items.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const stamp = new Date().toISOString();
  db.update(items)
    .set({
      archivedAt: parsed.data.archived ? stamp : null,
      updatedAt: stamp,
    })
    .where(eq(items.id, id))
    .run();

  return NextResponse.json({ ok: true });
}
