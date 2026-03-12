// Promote Hub Constants
import type {
  AdChannel,
  CampaignObjective,
  CampaignStatus,
  AdStatus,
  BidStrategyType,
  DateRangePreset,
  ProductPlacement,
} from "@/types/promote";
import { ChefHat, Package, Image } from "lucide-react";

// ============ CHANNELS ============
export const CHANNELS: Record<
  AdChannel,
  {
    id: AdChannel;
    name: string;
    description: string;
    icon: typeof ChefHat;
    objectives: CampaignObjective[];
    color: string;
  }
> = {
  recipe_ads: {
    id: "recipe_ads",
    name: "Recipe Ads",
    description: "Promote recipes in the FoodFix app home feed",
    icon: ChefHat,
    objectives: ["recipe_views"],
    color: "bg-orange-500",
  },
  ingredient_ads: {
    id: "ingredient_ads",
    name: "Ingredient Ads",
    description: "Show products when users view ingredients",
    icon: Package,
    objectives: ["ingredient_taps", "product_conversions"],
    color: "bg-green-500",
  },
  media_ads: {
    id: "media_ads",
    name: "Media Ads",
    description: "Brand awareness via banners and sponsorships",
    icon: Image,
    objectives: ["brand_awareness"],
    color: "bg-purple-500",
  },
};

export const CHANNEL_LIST = Object.values(CHANNELS);

// ============ OBJECTIVES ============
export const OBJECTIVES: Record<
  CampaignObjective,
  { name: string; description: string }
> = {
  recipe_views: {
    name: "Recipe Views",
    description: "Get more users to view your recipes",
  },
  ingredient_taps: {
    name: "Ingredient Taps",
    description: "Drive taps when users view ingredients",
  },
  product_conversions: {
    name: "Product Conversions",
    description: "Drive purchases through shopping lists",
  },
  brand_awareness: {
    name: "Brand Awareness",
    description: "Increase brand visibility with banner ads",
  },
};

// ============ STATUSES ============
export const CAMPAIGN_STATUSES: Record<
  CampaignStatus,
  { label: string; color: string; bgColor: string }
> = {
  draft: {
    label: "Draft",
    color: "text-gray-600",
    bgColor: "bg-gray-100",
  },
  pending_review: {
    label: "Pending Review",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
  },
  active: {
    label: "Active",
    color: "text-green-700",
    bgColor: "bg-green-100",
  },
  paused: {
    label: "Paused",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
  },
  completed: {
    label: "Completed",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
  },
  archived: {
    label: "Archived",
    color: "text-gray-500",
    bgColor: "bg-gray-50",
  },
  rejected: {
    label: "Rejected",
    color: "text-red-700",
    bgColor: "bg-red-100",
  },
};

export const AD_STATUSES: Record<
  AdStatus,
  { label: string; color: string; bgColor: string }
> = {
  active: {
    label: "Active",
    color: "text-green-700",
    bgColor: "bg-green-100",
  },
  paused: {
    label: "Paused",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
  },
  pending_review: {
    label: "Pending Review",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
  },
  rejected: {
    label: "Rejected",
    color: "text-red-700",
    bgColor: "bg-red-100",
  },
};

// ============ BID STRATEGIES ============
export const BID_STRATEGIES: Record<
  BidStrategyType,
  { name: string; description: string }
> = {
  manual_cpt: {
    name: "Manual CPT",
    description: "Set your own max cost per tap",
  },
  maximize_taps: {
    name: "Maximize Taps",
    description: "Auto-optimize bids to get the most taps within budget",
  },
};

// ============ PLACEMENTS ============
export const PRODUCT_PLACEMENTS: Record<
  ProductPlacement,
  { name: string; description: string }
> = {
  ingredient_list: {
    name: "Ingredient List",
    description: "Show when users view a recipe's ingredients",
  },
  shopping_match: {
    name: "Shopping Match",
    description: "Suggest products while building shopping lists",
  },
};

// ============ DATE RANGES ============
export const DATE_RANGE_PRESETS: Record<
  DateRangePreset,
  { label: string; days?: number }
> = {
  today: { label: "Today", days: 1 },
  "7d": { label: "Last 7 days", days: 7 },
  "30d": { label: "Last 30 days", days: 30 },
  "90d": { label: "Last 90 days", days: 90 },
  custom: { label: "Custom" },
};

// ============ DEFAULTS ============
export const DEFAULT_CURRENCY = "EUR";
export const DEFAULT_MAX_BID = 0.35;
export const MIN_DAILY_BUDGET = 5;
export const MAX_DAILY_BUDGET = 10000;

// ============ ROUTES ============
export const PROMOTE_ROUTES = {
  hub: "/promote",
  newCampaign: "/promote/campaigns/new",
  reports: "/promote/reports",
  campaigns: {
    list: "/campaigns",
    campaign: (id: string) => `/campaigns/${id}`,
  },
  recipeAds: {
    dashboard: "/promote/recipe-ads",
    campaigns: "/promote/recipe-ads/campaigns",
    newCampaign: "/promote/recipe-ads/campaigns/new",
    campaign: (id: string) => `/promote/recipe-ads/campaigns/${id}`,
    editCampaign: (id: string) => `/promote/recipe-ads/campaigns/${id}/edit`,
  },
  ingredientAds: {
    dashboard: "/promote/ingredient-ads",
    campaigns: "/promote/ingredient-ads/campaigns",
    newCampaign: "/promote/ingredient-ads/campaigns/new",
    campaign: (id: string) => `/promote/ingredient-ads/campaigns/${id}`,
    editCampaign: (id: string) => `/promote/ingredient-ads/campaigns/${id}/edit`,
  },
  mediaAds: {
    dashboard: "/promote/media-ads",
    campaigns: "/promote/media-ads/campaigns",
    newCampaign: "/promote/media-ads/campaigns/new",
    campaign: (id: string) => `/promote/media-ads/campaigns/${id}`,
    editCampaign: (id: string) => `/promote/media-ads/campaigns/${id}/edit`,
  },
};

// ============ CHANNEL ROUTE MAPPING ============
export function getChannelRoutes(channel: AdChannel) {
  switch (channel) {
    case "recipe_ads":
      return PROMOTE_ROUTES.recipeAds;
    case "ingredient_ads":
      return PROMOTE_ROUTES.ingredientAds;
    case "media_ads":
      return PROMOTE_ROUTES.mediaAds;
  }
}

export function getChannelEditRoute(channel: AdChannel, campaignId: string) {
  return getChannelRoutes(channel).editCampaign(campaignId);
}
