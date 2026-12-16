"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function PriorityStar({
  itemId,
  priority,
  className = "",
}: {
  itemId: string;
  priority: boolean;
  className?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [local, setLocal] = useState(priority);

  async function toggle(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const next = !local;
    setLocal(next);
    const res = await fetch(`/api/items/${itemId}/priority`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priority: next }),
    });
    if (!res.ok) {
      setLocal(!next);
      return;
    }
    startTransition(() => router.refresh());
  }

  return (
    <button
      type="button"
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none transition-colors ${
        local
          ? "text-[var(--star)]"
          : "text-[var(--espresso-muted)] hover:text-[var(--star)]"
      } ${className}`}
      aria-label={local ? "Unstar priority" : "Star as priority"}
      aria-pressed={local}
      disabled={pending}
      onClick={(e) => void toggle(e)}
    >
      {local ? "★" : "☆"}
    </button>
  );
}
