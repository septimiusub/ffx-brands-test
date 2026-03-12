import { z } from "zod";

// Step 1: Campaign Settings
export const campaignSettingsSchema = z.object({
  name: z.string().min(1, "Campaign name is required").max(100, "Name must be 100 characters or less"),
  countries: z.array(z.string()).min(1, "Select at least one country"),
  dailyBudget: z.number().min(5, "Minimum daily budget is 5").max(10000, "Maximum daily budget is 10,000"),
  totalBudget: z.number().min(0).optional(),
  currency: z.string().min(1, "Currency is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
});

export type CampaignSettingsFormData = z.infer<typeof campaignSettingsSchema>;

// Step 2: Targeting
export const campaignTargetingSchema = z.object({
  targeting: z.object({
    audienceMode: z.enum(["all", "specific"]),
    devices: z.array(z.enum(["ios", "android"])).optional(),
    customerTypes: z.array(z.enum(["new", "returning"])).optional(),
    recipeCategories: z.array(z.string()).optional(),
    ingredientCategories: z.array(z.string()).optional(),
  }),
  bidStrategy: z.object({
    type: z.enum(["manual_cpt", "maximize_taps"]),
  }),
  maxBid: z.number().min(0.01, "Minimum bid is 0.01").max(10, "Maximum bid is 10"),
});

export type CampaignTargetingFormData = z.infer<typeof campaignTargetingSchema>;

// Step 3: Ads
export const recipeAdSchema = z.object({
  name: z.string().min(1, "Ad name is required"),
  creative: z.object({
    kind: z.literal("recipe"),
    recipeId: z.string().min(1, "Select a recipe"),
    headline: z.string().max(50).optional(),
    copy: z.string().max(150).optional(),
  }),
});

export const productAdSchema = z.object({
  name: z.string().min(1, "Ad name is required"),
  creative: z.object({
    kind: z.literal("product"),
    productId: z.string().min(1, "Select a product"),
    placement: z.enum(["ingredient_list", "shopping_match"]),
    copy: z.string().max(150).optional(),
  }),
});

export const bannerAdSchema = z.object({
  name: z.string().min(1, "Ad name is required"),
  creative: z.object({
    kind: z.literal("banner"),
    title: z.string().min(1, "Banner title is required").max(30, "Max 30 characters"),
    cta: z.string().min(1, "CTA text is required").max(20, "Max 20 characters"),
    imageUrl: z.string().url("Invalid image URL"),
    linkUrl: z.string().min(1, "Link URL is required"),
  }),
});

export const campaignAdsSchema = z.object({
  ads: z.array(z.union([recipeAdSchema, productAdSchema, bannerAdSchema]))
    .min(1, "Add at least one ad"),
});

export type CampaignAdsFormData = z.infer<typeof campaignAdsSchema>;
