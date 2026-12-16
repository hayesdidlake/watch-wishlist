"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { MenuIcon } from "@/components/ui/icons";

export function EditableTitle({ initialTitle }: { initialTitle: string }) {
  const [title, setTitle] = useState(initialTitle);
  const [editing, setEditing] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function save(next: string) {
    const trimmed = next.trim() || "Wishlist";
    setTitle(trimmed);
    setEditing(false);
    await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageTitle: trimmed }),
    });
    startTransition(() => router.refresh());
  }

  return (
    <div className="animate-fade-up flex items-center justify-between gap-4 pt-5">
      {editing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => void save(title)}
          onKeyDown={(e) => {
            if (e.key === "Enter") void save(title);
            if (e.key === "Escape") {
              setTitle(initialTitle);
              setEditing(false);
            }
          }}
          className="w-full max-w-xl rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--espresso)] outline-none ring-[var(--pill-active)] focus:ring-2 sm:text-4xl"
          aria-label="Page title"
          disabled={pending}
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="text-left font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--espresso)] transition-opacity hover:opacity-80 sm:text-4xl"
          title="Click to edit title"
        >
          {title}
        </button>
      )}
      <button type="button" className="icon-btn" aria-label="Page options">
        <MenuIcon />
      </button>
    </div>
  );
}
