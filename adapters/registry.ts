import type { PriceSource } from "./types";
import { ebayStub } from "./ebay/stub";
import { serpApiStub } from "./serpapi/stub";

/** Phase 1: thin stubs only — no live network calls. */
export function getPriceSources(): PriceSource[] {
  return [ebayStub, serpApiStub];
}

export function getEnabledPriceSources(): PriceSource[] {
  return getPriceSources().filter((source) => source.enabled);
}
