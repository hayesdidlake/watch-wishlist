import type { PriceSource } from "../types";

export const ebayStub: PriceSource = {
  id: "ebay",
  label: "eBay Browse API",
  enabled: false,
  async search() {
    return [];
  },
};
