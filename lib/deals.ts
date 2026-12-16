import {
  bestTotalCents,
  type ConditionFilter,
  type ListingLike,
} from "@/lib/pricing";

/** DEAL when best total listing price is below reference retail. */
export function isDealVsReference(
  listings: ListingLike[],
  referencePriceCents: number,
  condition: ConditionFilter = "Any",
): boolean {
  const best = bestTotalCents(listings, condition);
  if (best == null || referencePriceCents <= 0) return false;
  return best < referencePriceCents;
}

export function domainFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host || null;
  } catch {
    return null;
  }
}
