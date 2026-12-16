import { formatUsdFromCents } from "@/lib/money";

export type ConditionFilter = "Any" | "New" | "Used";

export type ListingLike = {
  priceCents: number;
  shippingCents: number | null;
  condition: string | null;
};

export function totalListingCents(listing: ListingLike): number {
  return listing.priceCents + (listing.shippingCents ?? 0);
}

export function bestTotalCents(
  listings: ListingLike[],
  condition: ConditionFilter,
): number | null {
  const filtered =
    condition === "Any"
      ? listings
      : listings.filter(
          (l) => (l.condition ?? "").toLowerCase() === condition.toLowerCase(),
        );
  if (filtered.length === 0) return null;
  return Math.min(...filtered.map(totalListingCents));
}

/** Whole-percent vs retail. Negative = lower than retail. */
export function vsRetailPercent(
  bestTotalCentsValue: number,
  referencePriceCents: number,
): number {
  if (referencePriceCents <= 0) return 0;
  const raw =
    ((bestTotalCentsValue - referencePriceCents) / referencePriceCents) * 100;
  return Math.round(raw);
}

export function vsRetailLabel(percent: number): {
  text: string;
  tone: "lower" | "higher" | "equal";
} {
  if (percent === 0) return { text: "At retail", tone: "equal" };
  if (percent < 0) {
    return { text: `${Math.abs(percent)}% lower`, tone: "lower" };
  }
  return { text: `${percent}% higher`, tone: "higher" };
}

export function formatReferenceTooltip(args: {
  referencePriceCents: number;
  referencePriceSource: string;
  referencePriceDate: string;
}): string {
  const dollars = formatUsdFromCents(args.referencePriceCents);
  const date = new Date(args.referencePriceDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  });
  return `Reference: ${dollars} (${args.referencePriceSource}, added ${date}).`;
}

export function formatSizeChip(
  diameterMm: number | null | undefined,
  thicknessMm: number | null | undefined,
): string | null {
  if (diameterMm == null) return null;
  if (thicknessMm == null) return `${trimNum(diameterMm)} mm`;
  return `${trimNum(diameterMm)} × ${trimNum(thicknessMm)} mm`;
}

function trimNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n);
}

export function formatCheckedAgo(
  iso: string | null | undefined,
  now = new Date(),
): string | null {
  if (!iso) return null;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return null;
  const seconds = Math.max(0, Math.floor((now.getTime() - then) / 1000));
  if (seconds < 60) return "checked just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `checked ${minutes} ${minutes === 1 ? "min" : "mins"} ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 48) {
    return `checked ${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }
  const days = Math.floor(hours / 24);
  return `checked ${days} ${days === 1 ? "day" : "days"} ago`;
}
