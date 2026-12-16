import Link from "next/link";
import type { CSSProperties } from "react";

import { Sparkline } from "@/components/gallery/Sparkline";
import { formatUsdFromCents } from "@/lib/money";
import {
  bestTotalCents,
  formatCheckedAgo,
  formatReferenceTooltip,
  formatSizeChip,
  vsRetailLabel,
  vsRetailPercent,
  type ConditionFilter,
} from "@/lib/pricing";
import type { GalleryItem } from "@/lib/queries";

export function ItemCard({
  item,
  conditionFilter,
  style,
}: {
  item: GalleryItem;
  conditionFilter: ConditionFilter;
  style?: CSSProperties;
}) {
  const best = bestTotalCents(item.listings, conditionFilter);
  const sizeChip = formatSizeChip(item.caseDiameterMm, item.caseThicknessMm);
  const checked = formatCheckedAgo(item.lastCheckedAt);
  const tooltip = formatReferenceTooltip({
    referencePriceCents: item.referencePriceCents,
    referencePriceSource: item.referencePriceSource,
    referencePriceDate: item.referencePriceDate,
  });

  const vs =
    best == null
      ? null
      : vsRetailLabel(vsRetailPercent(best, item.referencePriceCents));

  const dealFromListings =
    best != null &&
    item.listings.some((l) => {
      const total = l.priceCents + (l.shippingCents ?? 0);
      return (
        total === best &&
        (conditionFilter === "Any" ||
          (l.condition ?? "").toLowerCase() ===
            conditionFilter.toLowerCase()) &&
        l.isDeal
      );
    });

  return (
    <Link
      href={`/items/${item.id}`}
      className="soft-card animate-fade-up group flex flex-col overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(63,44,34,0.1)]"
      style={style}
      title={tooltip}
    >
      <div className="relative aspect-square bg-[var(--parchment-soft)] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl ?? "/watches/placeholder.svg"}
          alt=""
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dealFromListings ? (
            <span className="rounded-full bg-[var(--deal)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--card)]">
              Deal
            </span>
          ) : null}
          {!item.verified ? (
            <span className="rounded-full bg-[var(--pill-active)] px-2 py-0.5 text-[11px] font-semibold text-[var(--espresso)]">
              Unverified reference
            </span>
          ) : null}
        </div>
        {sizeChip ? (
          <span className="absolute bottom-3 right-3 rounded-full bg-[rgba(255,252,247,0.92)] px-2 py-0.5 text-[11px] font-semibold text-[var(--espresso-soft)] shadow-sm">
            {sizeChip}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4 pt-3">
        <h3 className="text-[0.95rem] font-semibold leading-snug text-[var(--espresso)]">
          {item.name}
        </h3>
        <p className="truncate text-sm text-[var(--espresso-muted)]">
          {item.shortLink ?? item.reference ?? "—"}
        </p>

        <div className="mt-auto space-y-1.5 pt-2">
          {best == null ? (
            <p className="text-sm font-medium text-[var(--espresso-muted)]">
              No listings.
            </p>
          ) : (
            <>
              <div className="flex items-end justify-between gap-2">
                <p className="text-sm font-semibold tabular-nums">
                  {formatUsdFromCents(best)}
                </p>
                <Sparkline values={item.priceHistoryCents} />
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span
                  className={
                    vs?.tone === "lower"
                      ? "font-semibold text-[var(--vs-lower)]"
                      : vs?.tone === "higher"
                        ? "font-semibold text-[var(--vs-higher)]"
                        : "font-semibold text-[var(--espresso-muted)]"
                  }
                  title={tooltip}
                >
                  {vs?.text}
                </span>
                <span className="text-[var(--espresso-muted)]">
                  · {conditionFilter === "Any" ? "Any condition" : conditionFilter}
                </span>
              </div>
            </>
          )}
          {checked ? (
            <p className="text-[11px] text-[var(--espresso-muted)]">{checked}</p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
