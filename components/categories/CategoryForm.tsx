"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import type { Category } from "@/db/schema";

export function CategoryForm({
  initial,
  onDone,
}: {
  initial?: Category | null;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const res = await fetch(
      initial ? `/api/categories/${initial.id}` : "/api/categories",
      {
        method: initial ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      },
    );
    setPending(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as
        | { error?: string }
        | null;
      setError(data?.error ?? "Could not save category");
      return;
    }
    onDone?.();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block space-y-1 text-sm">
        <span className="font-medium text-[var(--espresso-soft)]">Name</span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
          placeholder="e.g. Watches"
        />
      </label>
      {error ? (
        <p className="text-sm text-[var(--vs-higher)]" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex justify-end gap-2">
        <button type="submit" className="pill" disabled={pending}>
          {pending ? "Saving…" : initial ? "Save category" : "Create category"}
        </button>
      </div>
    </form>
  );
}
