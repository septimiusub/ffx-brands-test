import type { Targeting, AdChannel } from "@/types/promote";

export interface ReachEstimate {
  min: number;
  max: number;
}

const BASE_REACH_PER_COUNTRY: Record<string, number> = {
  Romania: 45000,
  "United Kingdom": 120000,
  Germany: 95000,
  France: 85000,
  Italy: 75000,
  Spain: 70000,
  Netherlands: 40000,
  Belgium: 30000,
};

export function estimateReach(
  countries: string[],
  targeting: Targeting,
  channel: AdChannel
): ReachEstimate {
  if (countries.length === 0) return { min: 0, max: 0 };

  let baseReach = countries.reduce(
    (sum, c) => sum + (BASE_REACH_PER_COUNTRY[c] || 20000),
    0
  );

  // Channel multiplier
  const channelMultipliers: Record<AdChannel, number> = {
    recipe_ads: 0.8,
    ingredient_ads: 0.6,
    media_ads: 1.0,
  };
  baseReach *= channelMultipliers[channel];

  // Targeting narrowing
  if (targeting.audienceMode === "specific") {
    // Device filter
    if (targeting.devices && targeting.devices.length === 1) {
      baseReach *= targeting.devices[0] === "ios" ? 0.55 : 0.45;
    }

    // Customer type filter
    if (targeting.customerTypes && targeting.customerTypes.length === 1) {
      baseReach *= targeting.customerTypes[0] === "new" ? 0.4 : 0.6;
    }

    // Category targeting
    const categoryCount =
      (targeting.recipeCategories?.length || 0) +
      (targeting.ingredientCategories?.length || 0);
    if (categoryCount > 0) {
      baseReach *= Math.max(0.15, 1 - categoryCount * 0.1);
    }
  }

  const min = Math.round(baseReach * 0.7);
  const max = Math.round(baseReach * 1.3);

  return { min, max };
}

export function formatReach(estimate: ReachEstimate): string {
  const formatNum = (n: number): string => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(1) + "K";
    return n.toLocaleString();
  };
  return `${formatNum(estimate.min)} - ${formatNum(estimate.max)}`;
}
