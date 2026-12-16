"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ArchiveItemButton({
  itemId,
  archived,
}: {
  itemId: string;
  archived: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onToggle() {
    const next = !archived;
    if (
      next &&
      !window.confirm("Archive this item? It will hide from the gallery.")
    ) {
      return;
    }
    setPending(true);
    const res = await fetch(`/api/items/${itemId}/archive`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ archived: next }),
    });
    setPending(false);
    if (!res.ok) {
      window.alert("Could not update archive state");
      return;
    }
    if (next) {
      router.push("/");
    }
    router.refresh();
  }

  return (
    <button
      type="button"
      className="pill"
      disabled={pending}
      onClick={() => void onToggle()}
    >
      {pending
        ? "Updating…"
        : archived
          ? "Restore from archive"
          : "Archive item"}
    </button>
  );
}
