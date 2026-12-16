import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { items } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { boughtInputSchema, dollarsToCents } from "@/lib/validators";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json().catch(() => null);
  const parsed = boughtInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const db = ensureDbReady();
  const existing = db.select().from(items).where(eq(items.id, id)).get();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const stamp = new Date().toISOString();

  if (parsed.data.bought) {
    if (parsed.data.pricePaidDollars == null) {
      return NextResponse.json(
        { error: "pricePaidDollars is required when marking bought" },
        { status: 400 },
      );
    }
    db.update(items)
      .set({
        status: "bought",
        pricePaidCents: dollarsToCents(parsed.data.pricePaidDollars),
        boughtAt: stamp,
        updatedAt: stamp,
      })
      .where(eq(items.id, id))
      .run();
  } else {
    db.update(items)
      .set({
        status: "wanted",
        pricePaidCents: null,
        boughtAt: null,
        updatedAt: stamp,
      })
      .where(eq(items.id, id))
      .run();
  }

  const item = db.select().from(items).where(eq(items.id, id)).get();
  return NextResponse.json({ item });
}
