"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Category } from "@/db/schema";
import type { GalleryItem } from "@/lib/queries";

function dollarsFromCents(cents: number | null | undefined) {
  if (cents == null) return "";
  return (cents / 100).toFixed(2);
}

function todayInputDate() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function ItemForm({
  categories,
  initial,
  onDone,
}: {
  categories: Category[];
  initial?: GalleryItem | null;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [uploading, setUploading] = useState(false);

  async function onUpload(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError(null);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload/item", { method: "POST", body });
    setUploading(false);
    if (!res.ok) {
      setError("Image upload failed");
      return;
    }
    const data = (await res.json()) as { url: string };
    setImageUrl(data.url);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    const payload = {
      categoryId: String(form.get("categoryId") ?? ""),
      name: String(form.get("name") ?? ""),
      brand: String(form.get("brand") ?? "") || null,
      reference: String(form.get("reference") ?? "") || null,
      notes: String(form.get("notes") ?? "") || null,
      roleTag: String(form.get("roleTag") ?? "") || null,
      movementType: String(form.get("movementType") ?? "") || null,
      variant: String(form.get("variant") ?? "") || null,
      sizeNotes: String(form.get("sizeNotes") ?? "") || null,
      caseDiameterMm: form.get("caseDiameterMm")
        ? Number(form.get("caseDiameterMm"))
        : null,
      caseThicknessMm: form.get("caseThicknessMm")
        ? Number(form.get("caseThicknessMm"))
        : null,
      imageUrl: imageUrl || null,
      shortLink: String(form.get("shortLink") ?? "") || null,
      alertPriceDollars: form.get("alertPriceDollars")
        ? Number(form.get("alertPriceDollars"))
        : null,
      referencePriceDollars: Number(form.get("referencePriceDollars")),
      referencePriceSource: String(form.get("referencePriceSource") ?? ""),
      referencePriceDate: String(form.get("referencePriceDate") ?? ""),
      verified: form.get("verified") === "on",
    };

    const res = await fetch(
      initial ? `/api/items/${initial.id}` : "/api/items",
      {
        method: initial ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );
    setPending(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(data?.error ?? "Could not save item");
      return;
    }
    const data = (await res.json()) as { item: { id: string } };
    onDone?.();
    router.refresh();
    if (!initial) {
      router.push(`/items/${data.item.id}`);
    }
  }

  if (categories.length === 0) {
    return (
      <p className="text-sm text-[var(--espresso-muted)]">
        Create a category first, then add items.
      </p>
    );
  }

  const defaultCategoryId = initial?.categoryId ?? categories[0]!.id;

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1 text-sm sm:col-span-2">
          <span className="font-medium text-[var(--espresso-soft)]">Name *</span>
          <input
            name="name"
            required
            defaultValue={initial?.name ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Category *
          </span>
          <select
            name="categoryId"
            required
            defaultValue={defaultCategoryId}
            className="field"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">Role</span>
          <select
            name="roleTag"
            defaultValue={initial?.roleTag ?? ""}
            className="field"
          >
            <option value="">—</option>
            <option value="Everyday">Everyday</option>
            <option value="Dress">Dress</option>
            <option value="Sport">Sport</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">Brand</span>
          <input
            name="brand"
            defaultValue={initial?.brand ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Reference
          </span>
          <input
            name="reference"
            defaultValue={initial?.reference ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Reference price (USD) *
          </span>
          <input
            name="referencePriceDollars"
            type="number"
            min="0"
            step="0.01"
            required
            defaultValue={dollarsFromCents(initial?.referencePriceCents) || ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Reference source *
          </span>
          <input
            name="referencePriceSource"
            required
            defaultValue={initial?.referencePriceSource ?? ""}
            placeholder="e.g. Tissot US list"
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Reference date *
          </span>
          <input
            name="referencePriceDate"
            type="date"
            required
            defaultValue={
              initial?.referencePriceDate
                ? initial.referencePriceDate.slice(0, 10)
                : todayInputDate()
            }
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Alert price (USD)
          </span>
          <input
            name="alertPriceDollars"
            type="number"
            min="0"
            step="0.01"
            defaultValue={dollarsFromCents(initial?.alertPriceCents)}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Short link / domain
          </span>
          <input
            name="shortLink"
            defaultValue={initial?.shortLink ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Diameter (mm)
          </span>
          <input
            name="caseDiameterMm"
            type="number"
            min="0"
            step="0.1"
            defaultValue={initial?.caseDiameterMm ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Thickness (mm)
          </span>
          <input
            name="caseThicknessMm"
            type="number"
            min="0"
            step="0.1"
            defaultValue={initial?.caseThicknessMm ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Movement
          </span>
          <select
            name="movementType"
            defaultValue={initial?.movementType ?? ""}
            className="field"
          >
            <option value="">—</option>
            <option value="quartz">quartz</option>
            <option value="automatic">automatic</option>
            <option value="unknown">unknown</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium text-[var(--espresso-soft)]">
            Variant / dial
          </span>
          <input
            name="variant"
            defaultValue={initial?.variant ?? ""}
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm sm:col-span-2">
          <span className="font-medium text-[var(--espresso-soft)]">
            Image URL
          </span>
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://… or /uploads/…"
            className="field"
          />
        </label>
        <label className="block space-y-1 text-sm sm:col-span-2">
          <span className="font-medium text-[var(--espresso-soft)]">
            Or upload image
          </span>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={(e) => void onUpload(e.target.files?.[0])}
            className="block w-full text-sm text-[var(--espresso-muted)]"
          />
        </label>
        <label className="block space-y-1 text-sm sm:col-span-2">
          <span className="font-medium text-[var(--espresso-soft)]">Notes</span>
          <textarea
            name="notes"
            rows={3}
            defaultValue={initial?.notes ?? ""}
            className="field"
          />
        </label>
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input
            name="verified"
            type="checkbox"
            defaultChecked={initial?.verified ?? true}
          />
          <span>Reference verified</span>
        </label>
      </div>

      {imageUrl ? (
        <div className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--parchment-soft)] p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt=""
            className="mx-auto h-28 object-contain"
          />
        </div>
      ) : null}

      {error ? (
        <p className="text-sm text-[var(--vs-higher)]" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex justify-end gap-2">
        <button type="submit" className="pill" disabled={pending || uploading}>
          {pending ? "Saving…" : initial ? "Save item" : "Create item"}
        </button>
      </div>
    </form>
  );
}
