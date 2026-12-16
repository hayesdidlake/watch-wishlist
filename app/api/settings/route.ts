import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";

import { settings } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";

const patchSchema = z.object({
  pageTitle: z.string().min(1).max(120).optional(),
  bannerImageUrl: z.string().min(1).max(500).optional(),
});

export async function PATCH(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const db = ensureDbReady();
  const stamp = new Date().toISOString();
  const existing = db
    .select()
    .from(settings)
    .where(eq(settings.id, "default"))
    .get();

  if (!existing) {
    db.insert(settings)
      .values({
        id: "default",
        pageTitle: parsed.data.pageTitle ?? "Watch Wishlist",
        bannerImageUrl:
          parsed.data.bannerImageUrl ?? "/banner-placeholder.svg",
        sourcesJson: "{}",
        cadenceHours: 6,
        notifyChannel: "ntfy",
        updatedAt: stamp,
      })
      .run();
  } else {
    db.update(settings)
      .set({
        pageTitle: parsed.data.pageTitle ?? existing.pageTitle,
        bannerImageUrl: parsed.data.bannerImageUrl ?? existing.bannerImageUrl,
        updatedAt: stamp,
      })
      .where(eq(settings.id, "default"))
      .run();
  }

  return NextResponse.json({ ok: true });
}
