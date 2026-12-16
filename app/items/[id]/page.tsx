import Link from "next/link";
import { notFound } from "next/navigation";

import { formatUsdFromCents } from "@/lib/money";
import { getItemById } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) notFound();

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
        <div className="space-y-3 p-6">
          <p className="text-sm uppercase tracking-wide text-[var(--espresso-muted)]">
            {item.categoryName}
            {item.roleTag ? ` · ${item.roleTag}` : ""}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--espresso)]">
            {item.name}
          </h1>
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
                Notifications only (editable in Phase 3)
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
          <p className="pt-4 text-sm text-[var(--espresso-muted)]">
            Full detail UI (listings, history chart, editable alert) arrives in
            Phase 3.
          </p>
        </div>
      </article>
    </main>
  );
}
