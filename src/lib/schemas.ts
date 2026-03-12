import { z } from "zod";

// Login schema
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Nutrition facts schema
export const nutritionSchema = z.object({
  energyKj: z.number().min(0).optional(),
  energyKcal: z.number().min(0).optional(),
  fat: z.number().min(0).optional(),
  saturatedFat: z.number().min(0).optional(),
  carbohydrates: z.number().min(0).optional(),
  sugars: z.number().min(0).optional(),
  protein: z.number().min(0).optional(),
  salt: z.number().min(0).optional(),
});

// Product schemas
export const productSchema = z.object({
  name: z.string().min(1, "Product name is required").max(100),
  brandName: z.string().min(1, "Brand name is required").max(50),
  imageUrl: z.string().url("Invalid image URL").or(z.literal("")),
  labelInfo: z.string().min(1, "Label information is required").max(2000),
  allergens: z.string().max(500).optional(),
  nutrition: nutritionSchema.optional(),
  recommendedPrice: z.number().positive("Price must be positive").optional(),
  currency: z.string().max(5).optional(),
  externalLink: z.string().url("Invalid URL").or(z.literal("")).optional(),
  linkedIngredientIds: z.array(z.string()),
  linkedShopIngredientIds: z.array(z.string()),
  status: z.enum(["active", "draft", "archived"]),
});

export type ProductFormData = z.infer<typeof productSchema>;

// Recipe schema (for future use)
export const recipeSchema = z.object({
  title: z.string().min(1, "Recipe title is required").max(100),
  imageUrl: z.string().url("Invalid image URL").or(z.literal("")),
  description: z.string().max(500).optional(),
  content: z.object({
    ingredients: z.array(z.string()),
    steps: z.array(z.string()),
  }),
});

export type RecipeFormData = z.infer<typeof recipeSchema>;

// Promotion schemas
export const audienceSchema = z.object({
  devices: z.array(z.enum(["ios", "android"])).optional(),
  customerTypes: z.array(z.enum(["new", "returning", "all"])).optional(),
});

export const adGroupSchema = z.object({
  name: z.string().min(1, "Ad group name is required").max(50),
  maxCptBid: z.number().min(0.01, "Minimum bid is 0.01").max(100),
  audienceMode: z.enum(["all", "specific"]),
  audience: audienceSchema.optional(),
});

export const productCreativeSchema = z.object({
  kind: z.literal("products"),
  productIds: z.array(z.string()).min(1, "Select at least one product"),
  copy: z.string().max(150).optional(),
});

export const recipeCreativeSchema = z.object({
  kind: z.literal("recipes"),
  recipeIds: z.array(z.string()).min(1, "Select at least one recipe"),
  copy: z.string().max(150).optional(),
});

export const bannerCreativeSchema = z.object({
  kind: z.literal("banner"),
  title: z.string().min(1, "Banner title is required").max(50),
  cta: z.string().min(1, "CTA text is required").max(30),
  imageUrl: z.string().url("Invalid image URL"),
  linkUrl: z.string().min(1, "Link URL is required"),
});

export const creativeSchema = z.discriminatedUnion("kind", [
  productCreativeSchema,
  recipeCreativeSchema,
  bannerCreativeSchema,
]);

export const promotionStep1Schema = z.object({
  type: z.enum(["ingredient_list_product", "shopping_match_product", "home_feed_recipe", "banner"]),
  name: z.string().min(1, "Campaign name is required").max(100),
  countries: z.array(z.string()).min(1, "Select at least one country"),
  dailyBudget: z.number().min(1, "Minimum daily budget is €1").max(10000),
  currency: z.string().default("EUR"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
});

export const promotionStep2Schema = adGroupSchema;

// Full promotion creation schema (combined)
export const promotionSchema = z.object({
  type: z.enum(["ingredient_list_product", "shopping_match_product", "home_feed_recipe", "banner"]),
  name: z.string().min(1, "Campaign name is required").max(100),
  countries: z.array(z.string()).min(1, "Select at least one country"),
  dailyBudget: z.number().min(1, "Minimum daily budget is €1").max(10000),
  currency: z.string().default("EUR"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  adGroup: adGroupSchema,
  creative: creativeSchema,
});

export type PromotionFormData = z.infer<typeof promotionSchema>;
export type PromotionStep1Data = z.infer<typeof promotionStep1Schema>;
export type PromotionStep2Data = z.infer<typeof promotionStep2Schema>;

// Organization settings schema
export const orgSettingsSchema = z.object({
  name: z.string().min(1, "Organization name is required").max(100),
  description: z.string().max(500).optional(),
  logoUrl: z.string().url("Invalid logo URL").or(z.literal("")),
  websiteUrl: z.string().url("Invalid website URL").or(z.literal("")),
  contactEmail: z.string().email("Invalid email address"),
});

export type OrgSettingsFormData = z.infer<typeof orgSettingsSchema>;

// Add user schema
export const addUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.enum(["admin", "manager", "analyst"]),
});

export type AddUserFormData = z.infer<typeof addUserSchema>;
