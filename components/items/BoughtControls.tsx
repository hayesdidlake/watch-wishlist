"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import type { GalleryItem } from "@/lib/queries";

export function BoughtControls({ item }: { item: GalleryItem }) {
  const router = useRouter();
  const [price, setPrice] = useState(
    item.pricePaidCents != null ? (item.pricePaidCents / 100).toFixed(2) : "",
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function markBought() {
    setPending(true);
    setError(null);
    const res = await fetch(`/api/items/${item.id}/bought`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bought: true,
        pricePaidDollars: Number(price),
      }),
    });
    setPending(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(data?.error ?? "Could not mark bought");
      return;
    }
    router.refresh();
  }

  async function unbuy() {
    setPending(true);
    setError(null);
    const res = await fetch(`/api/items/${item.id}/bought`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bought: false }),
    });
    setPending(false);
    if (!res.ok) {
      setError("Could not undo purchase");
      return;
    }
    router.refresh();
  }

  if (item.status === "bought") {
    return (
      <div className="space-y-2 rounded-xl border border-[var(--card-border)] bg-[var(--parchment-soft)] p-4">
        <p className="text-sm font-medium text-[var(--espresso)]">
          Marked bought
          {item.pricePaidCents != null
            ? ` for $${(item.pricePaidCents / 100).toFixed(2)}`
            : ""}
        </p>
        <button
          type="button"
          className="pill"
          disabled={pending}
          onClick={() => void unbuy()}
        >
          {pending ? "Updating…" : "Move back to wishlist"}
        </button>
        {error ? (
          <p className="text-sm text-[var(--vs-higher)]">{error}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-xl border border-[var(--card-border)] bg-[var(--parchment-soft)] p-4">
      <p className="text-sm font-medium text-[var(--espresso)]">Bought</p>
      <label className="block space-y-1 text-sm">
        <span className="text-[var(--espresso-soft)]">Price paid (USD)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="field"
          required
        />
      </label>
      <button
        type="button"
        className="pill"
        disabled={pending || price === ""}
        onClick={() => void markBought()}
      >
        {pending ? "Saving…" : "Mark as bought"}
      </button>
      {error ? <p className="text-sm text-[var(--vs-higher)]">{error}</p> : null}
    </div>
  );
}
