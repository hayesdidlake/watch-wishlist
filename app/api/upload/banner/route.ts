import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

import { settings } from "@/db/schema";
import { ensureDbReady } from "@/lib/db-ready";

const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large" }, { status: 400 });
  }

  const ext =
    file.type === "image/png"
      ? "png"
      : file.type === "image/webp"
        ? "webp"
        : file.type === "image/gif"
          ? "gif"
          : file.type === "image/svg+xml"
            ? "svg"
            : "jpg";

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const filename = `banner-${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, filename), buffer);

  const url = `/uploads/${filename}`;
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
        pageTitle: "Wishlist",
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
