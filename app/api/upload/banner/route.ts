import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { settings } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";
import { saveUploadedImage } from "@/lib/upload";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  let url: string;
  try {
    url = await saveUploadedImage(file, "banner");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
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
        pageTitle: "Watch Wishlist",
        bannerImageUrl: url,
        sourcesJson: "{}",
        cadenceHours: 6,
        notifyChannel: "ntfy",
        updatedAt: stamp,
      })
      .run();
  } else {
    db.update(settings)
      .set({ bannerImageUrl: url, updatedAt: stamp })
      .where(eq(settings.id, "default"))
      .run();
  }

  return NextResponse.json({ url });
}
