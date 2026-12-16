"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteItemButton({ itemId }: { itemId: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onDelete() {
    if (!window.confirm("Delete this item permanently?")) return;
    setPending(true);
    const res = await fetch(`/api/items/${itemId}`, { method: "DELETE" });
    setPending(false);
    if (!res.ok) {
      window.alert("Could not delete item");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="pill !bg-[rgba(161,90,74,0.12)] text-[var(--vs-higher)]"
      disabled={pending}
      onClick={() => void onDelete()}
    >
      {pending ? "Deleting…" : "Delete item"}
    </button>
  );
}
