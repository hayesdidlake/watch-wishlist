import Link from "next/link";

import { formatUsdFromCents } from "@/lib/money";
import type { GalleryItem } from "@/lib/queries";

export function ItemCard({
  item,
  style,
}: {
  item: GalleryItem;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={`/items/${item.id}`}
      className="soft-card animate-fade-up group flex flex-col overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(63,44,34,0.1)]"
      style={style}
    >
      <div className="relative aspect-square bg-[var(--parchment-soft)] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl ?? "/watches/placeholder.svg"}
          alt=""
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {item.isDeal ? (
            <span className="rounded-full bg-[var(--deal)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--card)]">
              Deal
            </span>
          ) : null}
          {item.conditionBadge ? (
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--card)]"
              style={{
                background:
                  item.conditionBadge === "Used"
                    ? "var(--badge-used)"
                    : "var(--badge-new)",
              }}
            >
              {item.conditionBadge}
            </span>
          ) : null}
          {!item.verified ? (
            <span className="rounded-full bg-[var(--pill-active)] px-2 py-0.5 text-[11px] font-semibold text-[var(--espresso)]">
              Unverified reference
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4 pt-3">
        <h3 className="text-[0.95rem] font-semibold leading-snug text-[var(--espresso)]">
          {item.name}
        </h3>
        <p className="truncate text-sm text-[var(--espresso-muted)]">
          {item.shortLink ?? item.reference ?? "—"}
        </p>
        <p className="mt-auto pt-2 text-sm font-semibold tabular-nums">
          {formatUsdFromCents(item.placeholderBestPriceCents)}
        </p>
      </div>
    </Link>
  );
}
