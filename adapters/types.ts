export type ListingResult = {
  externalId: string;
  title: string;
  url: string;
  priceCents: number;
  currency: string;
  condition?: string | null;
  sellerRating?: number | null;
  shippingCents?: number | null;
  raw?: unknown;
};

export type SearchableItem = {
  id: string;
  name: string;
  brand?: string | null;
  reference?: string | null;
  query?: string | null;
};

/** Pluggable retail/used price source. Live adapters land in later phases. */
export interface PriceSource {
  id: string;
  label: string;
  enabled: boolean;
  search(item: SearchableItem): Promise<ListingResult[]>;
}
