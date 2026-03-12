// Promote Seed Data - Initial campaigns and activities
import type { Campaign, Activity } from "@/types/promote";

// Generate daily metrics for the past N days
function generateDailyMetrics(days: number, baseImpressions: number = 500) {
  const metrics: { date: string; impressions: number; taps: number; spend: number; conversions?: number }[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const impressions = Math.floor(baseImpressions * (0.7 + Math.random() * 0.6));
    const taps = Math.floor(impressions * (0.02 + Math.random() * 0.03));
    const spend = parseFloat((taps * (0.25 + Math.random() * 0.2)).toFixed(2));
    const conversions = Math.floor(taps * (0.1 + Math.random() * 0.1));

    metrics.push({
      date: date.toISOString().split("T")[0],
      impressions,
      taps,
      spend,
      conversions,
    });
  }

  return metrics;
}

// Aggregate metrics from daily data
function aggregateMetrics(byDay: ReturnType<typeof generateDailyMetrics>) {
  return {
    impressions: byDay.reduce((sum, d) => sum + d.impressions, 0),
    taps: byDay.reduce((sum, d) => sum + d.taps, 0),
    conversions: byDay.reduce((sum, d) => sum + (d.conversions || 0), 0),
    spend: parseFloat(byDay.reduce((sum, d) => sum + d.spend, 0).toFixed(2)),
    byDay,
  };
}

export const campaignSeedData: Campaign[] = [
  // ============ RECIPE ADS ============
  {
    id: "cmp_spring_pasta",
    orgId: "org_foodfix_demo_ro",
    channel: "recipe_ads",
    name: "Spring Pasta Collection",
    objective: "recipe_views",
    status: "active",
    dailyBudget: 20,
    currency: "EUR",
    startDate: "2026-02-10",
    endDate: "2026-03-10",
    countries: ["Romania"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "manual_cpt" },
    maxBid: 0.35,
    ads: [
      {
        id: "ad_tomato_pasta",
        campaignId: "cmp_spring_pasta",
        name: "10-Minute Tomato Pasta",
        status: "active",
        creative: {
          kind: "recipe",
          recipeId: "rcp_10min_tomato_pasta",
          headline: "Quick weekday dinner",
          copy: "Ready in just 10 minutes!",
        },
        metrics: { impressions: 8450, taps: 312, conversions: 42, spend: 98.5 },
      },
    ],
    metrics: aggregateMetrics(generateDailyMetrics(17, 600)),
    createdAt: "2026-02-09T10:00:00Z",
    updatedAt: "2026-02-15T14:30:00Z",
  },
  {
    id: "cmp_masterchef_recipes",
    orgId: "org_masterchef_partners",
    channel: "recipe_ads",
    name: "MasterChef Signature Dishes",
    objective: "recipe_views",
    status: "pending_review",
    dailyBudget: 50,
    currency: "EUR",
    startDate: "2026-02-20",
    endDate: "2026-03-20",
    countries: ["Romania", "United Kingdom"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "maximize_taps" },
    maxBid: 0.45,
    ads: [
      {
        id: "ad_creamy_chicken",
        campaignId: "cmp_masterchef_recipes",
        name: "Creamy Chicken Pasta",
        status: "pending_review",
        creative: {
          kind: "recipe",
          recipeId: "rcp_creamy_chicken_pasta",
          headline: "Chef's Special",
          copy: "Inspired by MasterChef winners",
        },
        metrics: { impressions: 0, taps: 0, conversions: 0, spend: 0 },
      },
    ],
    metrics: { impressions: 0, taps: 0, conversions: 0, spend: 0, byDay: [] },
    createdAt: "2026-02-14T09:00:00Z",
    updatedAt: "2026-02-14T09:00:00Z",
  },
  {
    id: "cmp_summer_recipes",
    orgId: "org_foodfix_demo_ro",
    channel: "recipe_ads",
    name: "Summer Light Meals",
    objective: "recipe_views",
    status: "draft",
    dailyBudget: 15,
    currency: "EUR",
    startDate: "2026-06-01",
    countries: ["Romania"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "manual_cpt" },
    maxBid: 0.30,
    ads: [],
    metrics: { impressions: 0, taps: 0, conversions: 0, spend: 0, byDay: [] },
    createdAt: "2026-02-15T11:00:00Z",
    updatedAt: "2026-02-15T11:00:00Z",
  },

  // ============ INGREDIENT ADS ============
  {
    id: "cmp_roma_sauce_promo",
    orgId: "org_foodfix_demo_ro",
    channel: "ingredient_ads",
    name: "Roma Sauce in Ingredient Lists",
    objective: "ingredient_taps",
    status: "active",
    dailyBudget: 10,
    currency: "EUR",
    startDate: "2026-02-11",
    endDate: "2026-02-28",
    countries: ["Romania"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "manual_cpt" },
    maxBid: 0.35,
    ads: [
      {
        id: "ad_roma_sauce",
        campaignId: "cmp_roma_sauce_promo",
        name: "Roma Tomato Sauce",
        status: "active",
        creative: {
          kind: "product",
          productId: "prd_roma_pasta_sauce",
          placement: "ingredient_list",
          copy: "Make pasta night easier.",
        },
        metrics: { impressions: 11862, taps: 435, conversions: 56, spend: 122.09 },
      },
    ],
    metrics: aggregateMetrics(generateDailyMetrics(17, 700)),
    createdAt: "2026-02-10T12:00:00Z",
    updatedAt: "2026-02-15T12:00:00Z",
  },
  {
    id: "cmp_olive_oil_shopping",
    orgId: "org_foodfix_demo_ro",
    channel: "ingredient_ads",
    name: "Olive Oil Shopping Match",
    objective: "product_conversions",
    status: "active",
    dailyBudget: 8,
    currency: "EUR",
    startDate: "2026-02-01",
    countries: ["Romania"],
    targeting: {
      audienceMode: "specific",
      devices: ["ios", "android"],
      customerTypes: ["new"],
    },
    bidStrategy: { type: "manual_cpt" },
    maxBid: 0.40,
    ads: [
      {
        id: "ad_olive_oil",
        campaignId: "cmp_olive_oil_shopping",
        name: "Green Valley Olive Oil",
        status: "active",
        creative: {
          kind: "product",
          productId: "prd_green_olive_oil",
          placement: "shopping_match",
          copy: "Premium cold-pressed EVOO",
        },
        metrics: { impressions: 6234, taps: 198, conversions: 31, spend: 68.45 },
      },
    ],
    metrics: aggregateMetrics(generateDailyMetrics(15, 400)),
    createdAt: "2026-01-30T10:00:00Z",
    updatedAt: "2026-02-14T16:00:00Z",
  },
  {
    id: "cmp_masterchef_pasta_promo",
    orgId: "org_masterchef_partners",
    channel: "ingredient_ads",
    name: "MasterChef Pasta Ingredient Match",
    objective: "ingredient_taps",
    status: "paused",
    dailyBudget: 12,
    currency: "EUR",
    startDate: "2026-01-15",
    endDate: "2026-02-15",
    countries: ["Romania", "United Kingdom"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "manual_cpt" },
    maxBid: 0.38,
    ads: [
      {
        id: "ad_mc_pasta",
        campaignId: "cmp_masterchef_pasta_promo",
        name: "MasterChef Bronze Cut Pasta",
        status: "paused",
        creative: {
          kind: "product",
          productId: "prd_masterchef_pasta",
          placement: "ingredient_list",
          copy: "Restaurant quality at home",
        },
        metrics: { impressions: 15420, taps: 521, conversions: 67, spend: 178.92 },
      },
    ],
    metrics: aggregateMetrics(generateDailyMetrics(30, 500)),
    createdAt: "2026-01-14T14:00:00Z",
    updatedAt: "2026-02-15T09:00:00Z",
  },

  // ============ MEDIA ADS ============
  {
    id: "cmp_brand_awareness_q1",
    orgId: "org_foodfix_demo_ro",
    channel: "media_ads",
    name: "Brand Awareness Banner Q1",
    objective: "brand_awareness",
    status: "active",
    dailyBudget: 25,
    currency: "EUR",
    startDate: "2026-01-01",
    endDate: "2026-03-31",
    countries: ["Romania"],
    targeting: {
      audienceMode: "specific",
      devices: ["ios"],
      customerTypes: ["new"],
    },
    bidStrategy: { type: "maximize_taps" },
    maxBid: 0.25,
    ads: [
      {
        id: "ad_banner_cook_faster",
        campaignId: "cmp_brand_awareness_q1",
        name: "Cook Faster Banner",
        status: "active",
        creative: {
          kind: "banner",
          title: "Cook faster this week",
          cta: "Try Roma Sauce",
          imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc500f?w=1200&q=80",
          linkUrl: "foodfix://product/prd_roma_pasta_sauce",
        },
        metrics: { impressions: 24560, taps: 892, conversions: 156, spend: 198.50 },
      },
    ],
    metrics: aggregateMetrics(generateDailyMetrics(45, 550)),
    createdAt: "2025-12-28T10:00:00Z",
    updatedAt: "2026-02-15T08:00:00Z",
  },
  {
    id: "cmp_masterchef_brand",
    orgId: "org_masterchef_partners",
    channel: "media_ads",
    name: "MasterChef Brand Campaign",
    objective: "brand_awareness",
    status: "draft",
    dailyBudget: 40,
    currency: "EUR",
    startDate: "2026-03-01",
    countries: ["Romania", "United Kingdom"],
    targeting: { audienceMode: "all" },
    bidStrategy: { type: "maximize_taps" },
    maxBid: 0.30,
    ads: [
      {
        id: "ad_mc_banner",
        campaignId: "cmp_masterchef_brand",
        name: "MasterChef Launch Banner",
        status: "pending_review",
        creative: {
          kind: "banner",
          title: "Cook like a MasterChef",
          cta: "See Recipes",
          imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
          linkUrl: "foodfix://brand/masterchef",
        },
        metrics: { impressions: 0, taps: 0, conversions: 0, spend: 0 },
      },
    ],
    metrics: { impressions: 0, taps: 0, conversions: 0, spend: 0, byDay: [] },
    createdAt: "2026-02-15T15:00:00Z",
    updatedAt: "2026-02-15T15:00:00Z",
  },
];

export const activitySeedData: Activity[] = [
  {
    id: "act_1",
    orgId: "org_foodfix_demo_ro",
    type: "campaign_activated",
    campaignId: "cmp_spring_pasta",
    campaignName: "Spring Pasta Collection",
    timestamp: "2026-02-15T14:30:00Z",
  },
  {
    id: "act_2",
    orgId: "org_foodfix_demo_ro",
    type: "campaign_created",
    campaignId: "cmp_summer_recipes",
    campaignName: "Summer Light Meals",
    timestamp: "2026-02-15T11:00:00Z",
  },
  {
    id: "act_3",
    orgId: "org_masterchef_partners",
    type: "ad_created",
    campaignId: "cmp_masterchef_brand",
    campaignName: "MasterChef Brand Campaign",
    adId: "ad_mc_banner",
    adName: "MasterChef Launch Banner",
    timestamp: "2026-02-15T15:00:00Z",
  },
  {
    id: "act_4",
    orgId: "org_masterchef_partners",
    type: "campaign_paused",
    campaignId: "cmp_masterchef_pasta_promo",
    campaignName: "MasterChef Pasta Ingredient Match",
    timestamp: "2026-02-15T09:00:00Z",
  },
  {
    id: "act_5",
    orgId: "org_foodfix_demo_ro",
    type: "campaign_created",
    campaignId: "cmp_brand_awareness_q1",
    campaignName: "Brand Awareness Banner Q1",
    timestamp: "2025-12-28T10:00:00Z",
  },
  {
    id: "act_6",
    orgId: "org_foodfix_demo_ro",
    type: "campaign_activated",
    campaignId: "cmp_roma_sauce_promo",
    campaignName: "Roma Sauce in Ingredient Lists",
    timestamp: "2026-02-11T08:00:00Z",
  },
];
