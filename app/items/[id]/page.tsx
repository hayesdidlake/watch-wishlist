import Link from "next/link";
import { notFound } from "next/navigation";

import { ArchiveItemButton } from "@/components/items/ArchiveItemButton";
import { BoughtControls } from "@/components/items/BoughtControls";
import { ItemEditPanel } from "@/components/items/ItemEditPanel";
import { PriorityStar } from "@/components/items/PriorityStar";
import { formatUsdFromCents } from "@/lib/money";
import { getCategories, getItemById } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) notFound();
  const categories = getCategories();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="text-sm font-medium text-[var(--espresso-muted)] hover:text-[var(--espresso)]"
      >
        ← Back to wishlist
      </Link>
      <article className="soft-card mt-4 overflow-hidden animate-soft-in">
        <div className="aspect-[4/3] bg-[var(--parchment-soft)] p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.imageUrl ?? "/watches/placeholder.svg"}
            alt=""
            className="mx-auto h-full max-h-80 object-contain"
          />
        </div>
        <div className="space-y-4 p-6">
          <p className="text-sm uppercase tracking-wide text-[var(--espresso-muted)]">
            {item.categoryName}
            {item.roleTag ? ` · ${item.roleTag}` : ""}
            {item.status === "bought" ? " · Bought" : ""}
          </p>
          <div className="flex items-start justify-between gap-3">
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--espresso)]">
              {item.name}
            </h1>
            <PriorityStar itemId={item.id} priority={item.priority} />
          </div>
          <p className="text-[var(--espresso-soft)]">
            {[item.brand, item.reference].filter(Boolean).join(" · ")}
          </p>
          {!item.verified ? (
            <p className="inline-flex rounded-full bg-[var(--pill-active)] px-3 py-1 text-sm font-medium">
              Unverified reference
            </p>
          ) : null}
          <dl className="grid gap-2 pt-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[var(--espresso-muted)]">Reference price</dt>
              <dd className="font-semibold">
                {formatUsdFromCents(item.referencePriceCents)}
              </dd>
              <dd className="text-[var(--espresso-muted)]">
                {item.referencePriceSource}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--espresso-muted)]">Alert price</dt>
              <dd className="font-semibold">
                {formatUsdFromCents(item.alertPriceCents)}
              </dd>
              <dd className="text-[var(--espresso-muted)]">
                Notifications only (live alerts in Phase 4)
              </dd>
            </div>
            <div>
              <dt className="text-[var(--espresso-muted)]">Notes</dt>
              <dd>{item.notes ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-[var(--espresso-muted)]">Movement</dt>
              <dd>{item.movementType ?? "—"}</dd>
            </div>
          </dl>

          <BoughtControls item={item} />

          <ItemEditPanel item={item} categories={categories} />

          <div className="pt-2">
            <ArchiveItemButton
              itemId={item.id}
              archived={Boolean(item.archivedAt)}
            />
          </div>

          <p className="pt-2 text-sm text-[var(--espresso-muted)]">
            Listings table, history chart, and live price checks arrive in Phase
            3.
          </p>
        </div>
      </article>
    </main>
  );
}
