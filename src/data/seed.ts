import type { SeedData } from "@/types";
import seedJson from "@/../docs/brands_portal_seed.json";

export const seedData: SeedData = seedJson as SeedData;

export function getSeedData(): SeedData {
  return seedData;
}
