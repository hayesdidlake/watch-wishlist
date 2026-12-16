import type { PriceSource } from "../types";

/** Feature-flagged slot until Phase 5. Amazon is skipped forever. */
export const serpApiStub: PriceSource = {
  id: "serpapi",
  label: "SerpAPI (stub)",
  enabled: process.env.ENABLE_SERPAPI === "true",
  async search() {
    return [];
  },
};
