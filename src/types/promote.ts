// Promote Hub Types - Campaign-based advertising system
// Three channels: Recipe Ads, Ingredient Ads, Media Ads

// ============ CHANNELS ============
export type AdChannel = "recipe_ads" | "ingredient_ads" | "media_ads";

// ============ CAMPAIGN ============
export type CampaignObjective =
  | "recipe_views"          // Recipe Ads
  | "ingredient_taps"       // Ingredient Ads
  | "product_conversions"   // Ingredient Ads
  | "brand_awareness";      // Media Ads

export type CampaignStatus =
  | "draft"
  | "pending_review"
  | "active"
  | "paused"
  | "completed"
  | "archived"
  | "rejected";

export type BidStrategyType = "manual_cpt" | "maximize_taps";

export interface BidStrategy {
  type: BidStrategyType;
}

export type DeviceType = "ios" | "android";
export type CustomerType = "new" | "returning";

export interface Targeting {
  audienceMode: "all" | "specific";
  devices?: DeviceType[];
  customerTypes?: CustomerType[];
  recipeCategories?: string[];
  ingredientCategories?: string[];
}

export interface CampaignMetrics {
  impressions: number;
  taps: number;
  conversions: number;
  spend: number;
  byDay: DayMetrics[];
}

export interface DayMetrics {
  date: string;
  impressions: number;
  taps: number;
  spend: number;
  conversions?: number;
}

export interface Campaign {
  id: string;
  orgId: string;
  channel: AdChannel;
  name: string;
  objective: CampaignObjective;
  status: CampaignStatus;

  // Budget & Schedule
  dailyBudget: number;
  totalBudget?: number;
  currency: string;
  startDate: string;
  endDate?: string;

  // Targeting
  countries: string[];
  targeting: Targeting;
  bidStrategy: BidStrategy;
  maxBid: number;

  // Ads directly under campaign
  ads: Ad[];

  metrics: CampaignMetrics;
  createdAt: string;
  updatedAt: string;
  rejectionReason?: string;
  rejectedAt?: string;
}

// ============ ADS ============
export type AdStatus = "active" | "paused" | "pending_review" | "rejected";

export interface AdMetrics {
  impressions: number;
  taps: number;
  conversions: number;
  spend: number;
}

export interface Ad {
  id: string;
  campaignId: string;
  name: string;
  status: AdStatus;
  creative: Creative;
  metrics: AdMetrics;
}

// ============ CREATIVES ============
export type Creative = RecipeCreative | ProductCreative | BannerCreative;

export interface RecipeCreative {
  kind: "recipe";
  recipeId: string;
  headline?: string;
  copy?: string;
}

export type ProductPlacement = "ingredient_list" | "shopping_match";

export interface ProductCreative {
  kind: "product";
  productId: string;
  placement: ProductPlacement;
  copy?: string;
}

export interface BannerCreative {
  kind: "banner";
  title: string;
  cta: string;
  imageUrl: string;
  linkUrl: string;
}

// ============ ACTIVITY ============
export type ActivityType =
  | "campaign_created"
  | "campaign_activated"
  | "campaign_paused"
  | "campaign_completed"
  | "ad_created"
  | "ad_paused"
  | "ad_approved"
  | "ad_rejected";

export interface Activity {
  id: string;
  orgId: string;
  type: ActivityType;
  campaignId: string;
  campaignName: string;
  adId?: string;
  adName?: string;
  timestamp: string;
}

// ============ AGGREGATE METRICS ============
export interface ChannelMetrics {
  channel: AdChannel;
  activeCampaigns: number;
  totalSpend: number;
  impressions: number;
  taps: number;
  conversions: number;
}

export interface HubMetrics {
  totalSpend: number;
  totalImpressions: number;
  totalConversions: number;
  spendTrend: number;      // Percentage change
  impressionsTrend: number;
  conversionsTrend: number;
  byChannel: ChannelMetrics[];
}

// ============ FORM TYPES ============
export interface CampaignFormData {
  // Step 1: Settings
  name: string;
  countries: string[];
  dailyBudget: number;
  totalBudget?: number;
  currency: string;
  startDate: string;
  endDate?: string;

  // Step 2: Targeting
  targeting: Targeting;
  bidStrategy: BidStrategy;
  maxBid: number;

  // Step 3: Ads (channel-specific)
  ads: AdFormData[];
}

export interface AdFormData {
  id?: string;
  name: string;
  creative: Creative;
}

// ============ DATE RANGE ============
export type DateRangePreset = "today" | "7d" | "30d" | "90d" | "custom";

export interface DateRange {
  preset: DateRangePreset;
  startDate?: string;
  endDate?: string;
}
