// Domain Types for FoodFix Brands Portal

export type Role = "admin" | "manager" | "analyst";
export type MembershipStatus = "active" | "pending" | "blocked";
export type ProductStatus = "active" | "draft" | "archived";
export type PromotionStatus = "draft" | "submitted" | "active" | "paused" | "completed" | "archived" | "rejected";
export type PromotionType = "ingredient_list_product" | "shopping_match_product" | "home_feed_recipe" | "banner";
export type AudienceMode = "all" | "specific";
export type DeviceType = "ios" | "android";
export type CustomerType = "new" | "returning" | "all";
export type InvoiceStatus = "paid" | "unpaid" | "overdue";

export interface Organization {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  websiteUrl: string;
  contactEmail: string;
  defaultCountries: string[];
  defaultCurrency?: string;
}

export interface Membership {
  orgId: string;
  role: Role;
  status: MembershipStatus;
}

export interface User {
  id: string;
  email: string;
  name: string;
  memberships: Membership[];
}

export interface FoodFixIngredient {
  id: string;
  name: string;
}

export interface NutritionFacts {
  energyKj?: number;
  energyKcal?: number;
  fat?: number;
  saturatedFat?: number;
  carbohydrates?: number;
  sugars?: number;
  protein?: number;
  salt?: number;
}

export interface ShopIngredient {
  id: string;
  shopName: string;
  productName: string;
  productUrl?: string;
}

export type OrchestrationStatus = "none" | "pending" | "ready";

export interface Product {
  id: string;
  orgId: string;
  name: string;
  brandName: string;
  imageUrl: string;
  labelInfo: string;
  allergens?: string;
  nutrition?: NutritionFacts;
  recommendedPrice?: number;
  currency?: string;
  externalLink?: string;
  linkedIngredientIds: string[];
  linkedShopIngredientIds: string[];
  orchestrationStatus: OrchestrationStatus;
  status: ProductStatus;
  updatedAt: string;
}

export interface RecipeContent {
  ingredients: string[];
  steps: string[];
}

export interface Recipe {
  id: string;
  orgId: string;
  title: string;
  imageUrl: string;
  description: string;
  content: RecipeContent;
  updatedAt: string;
}

export interface Audience {
  devices?: DeviceType[];
  customerTypes?: CustomerType[];
}

export interface AdGroup {
  name: string;
  maxCptBid: number;
  audienceMode: AudienceMode;
  audience?: Audience;
}

export interface ProductCreative {
  kind: "products";
  productIds: string[];
  copy: string;
}

export interface RecipeCreative {
  kind: "recipes";
  recipeIds: string[];
  copy: string;
}

export interface BannerCreative {
  kind: "banner";
  title: string;
  cta: string;
  imageUrl: string;
  linkUrl: string;
}

export type Creative = ProductCreative | RecipeCreative | BannerCreative;

export interface DayMetrics {
  date: string;
  impressions: number;
  taps: number;
  spend: number;
}

export interface PromotionMetrics {
  impressions: number;
  taps: number;
  conversions: number;
  spend: number;
  byDay: DayMetrics[];
}

export interface Promotion {
  id: string;
  orgId: string;
  name: string;
  type: PromotionType;
  status: PromotionStatus;
  countries: string[];
  dailyBudget: number;
  currency: string;
  startDate: string;
  endDate?: string;
  adGroup: AdGroup;
  creative: Creative;
  metrics: PromotionMetrics;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  orgId: string;
  period: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issuedAt: string;
  pdfUrl: string | null;
}

// Seed data structure
export interface SeedData {
  meta: {
    generatedAt: string;
    version: string;
    notes: string;
  };
  organizations: Organization[];
  users: User[];
  foodfixIngredients: FoodFixIngredient[];
  shopIngredients: ShopIngredient[];
  products: Product[];
  recipes: Recipe[];
  promotions: Promotion[];
  invoices: Invoice[];
}

// Session types
export interface Session {
  userId: string;
  activeOrgId: string | null;
}

// Permission helpers
export const ROLE_PERMISSIONS = {
  admin: {
    dashboard: "view",
    products: "crud",
    recipes: "crud",
    promotions: "crud",
    users: "crud",
    billing: "view",
    orgSettings: "edit",
  },
  manager: {
    dashboard: "view",
    products: "crud",
    recipes: "crud",
    promotions: "crud",
    users: "none",
    billing: "none",
    orgSettings: "none",
  },
  analyst: {
    dashboard: "view",
    products: "view",
    recipes: "view",
    promotions: "view",
    users: "none",
    billing: "none",
    orgSettings: "none",
  },
} as const;

export type Permission = "none" | "view" | "edit" | "crud";
export type Resource = keyof (typeof ROLE_PERMISSIONS)["admin"];

export function hasPermission(
  role: Role,
  resource: Resource,
  action: "view" | "create" | "edit" | "delete"
): boolean {
  const perm = ROLE_PERMISSIONS[role][resource];
  if (perm === "none") return false;
  if (perm === "view") return action === "view";
  if (perm === "edit") return action === "view" || action === "edit";
  if (perm === "crud") return true;
  return false;
}
