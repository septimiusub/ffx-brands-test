import type {
  User,
  Organization,
  Product,
  Recipe,
  Promotion,
  Invoice,
  FoodFixIngredient,
  ShopIngredient,
  Session,
} from "@/types";
import { seedData } from "./seed";
import { initializePromoteData } from "./promote-repository";

const STORAGE_KEYS = {
  USERS: "ffx_users",
  ORGANIZATIONS: "ffx_organizations",
  PRODUCTS: "ffx_products",
  RECIPES: "ffx_recipes",
  PROMOTIONS: "ffx_promotions",
  INVOICES: "ffx_invoices",
  INGREDIENTS: "ffx_ingredients",
  SHOP_INGREDIENTS: "ffx_shop_ingredients",
  SESSION: "ffx_session",
  INITIALIZED: "ffx_initialized",
};

// Initialize localStorage with seed data if not already done
export function initializeData(): void {
  if (typeof window === "undefined") return;

  const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  if (initialized) return;

  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(seedData.users));
  localStorage.setItem(STORAGE_KEYS.ORGANIZATIONS, JSON.stringify(seedData.organizations));
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(seedData.products));
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(seedData.recipes));
  localStorage.setItem(STORAGE_KEYS.PROMOTIONS, JSON.stringify(seedData.promotions));
  localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(seedData.invoices));
  localStorage.setItem(STORAGE_KEYS.INGREDIENTS, JSON.stringify(seedData.foodfixIngredients));
  localStorage.setItem(STORAGE_KEYS.SHOP_INGREDIENTS, JSON.stringify(seedData.shopIngredients));
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");

  // Also initialize promote data
  initializePromoteData();
}

// Reset data to seed state
export function resetData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  initializeData();
}

// Generic helpers
function getFromStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Session
export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const session = localStorage.getItem(STORAGE_KEYS.SESSION);
  return session ? JSON.parse(session) : null;
}

export function setSession(session: Session | null): void {
  if (typeof window === "undefined") return;
  if (session) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

// Users
export function getUsers(): User[] {
  return getFromStorage<User>(STORAGE_KEYS.USERS);
}

export function getUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function updateUser(id: string, updates: Partial<User>): User | undefined {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return undefined;
  users[index] = { ...users[index], ...updates };
  saveToStorage(STORAGE_KEYS.USERS, users);
  return users[index];
}

// Organizations
export function getOrganizations(): Organization[] {
  return getFromStorage<Organization>(STORAGE_KEYS.ORGANIZATIONS);
}

export function getOrganizationById(id: string): Organization | undefined {
  return getOrganizations().find((o) => o.id === id);
}

export function updateOrganization(id: string, updates: Partial<Organization>): Organization | undefined {
  const orgs = getOrganizations();
  const index = orgs.findIndex((o) => o.id === id);
  if (index === -1) return undefined;
  orgs[index] = { ...orgs[index], ...updates };
  saveToStorage(STORAGE_KEYS.ORGANIZATIONS, orgs);
  return orgs[index];
}

// Products
export function getProducts(): Product[] {
  return getFromStorage<Product>(STORAGE_KEYS.PRODUCTS);
}

export function getProductsByOrg(orgId: string): Product[] {
  return getProducts().filter((p) => p.orgId === orgId);
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function createProduct(data: Omit<Product, "id" | "updatedAt">): Product {
  const products = getProducts();
  const product: Product = {
    ...data,
    id: generateId("prd"),
    updatedAt: new Date().toISOString(),
  };
  products.push(product);
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  return product;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | undefined {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  products[index] = {
    ...products[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  return products[index];
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  return true;
}

// Recipes
export function getRecipes(): Recipe[] {
  return getFromStorage<Recipe>(STORAGE_KEYS.RECIPES);
}

export function getRecipesByOrg(orgId: string): Recipe[] {
  return getRecipes().filter((r) => r.orgId === orgId);
}

export function getRecipeById(id: string): Recipe | undefined {
  return getRecipes().find((r) => r.id === id);
}

export function createRecipe(data: Omit<Recipe, "id" | "updatedAt">): Recipe {
  const recipes = getRecipes();
  const recipe: Recipe = {
    ...data,
    id: generateId("rcp"),
    updatedAt: new Date().toISOString(),
  };
  recipes.push(recipe);
  saveToStorage(STORAGE_KEYS.RECIPES, recipes);
  return recipe;
}

export function updateRecipe(id: string, updates: Partial<Recipe>): Recipe | undefined {
  const recipes = getRecipes();
  const index = recipes.findIndex((r) => r.id === id);
  if (index === -1) return undefined;
  recipes[index] = {
    ...recipes[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveToStorage(STORAGE_KEYS.RECIPES, recipes);
  return recipes[index];
}

export function deleteRecipe(id: string): boolean {
  const recipes = getRecipes();
  const index = recipes.findIndex((r) => r.id === id);
  if (index === -1) return false;
  recipes.splice(index, 1);
  saveToStorage(STORAGE_KEYS.RECIPES, recipes);
  return true;
}

// Promotions
export function getPromotions(): Promotion[] {
  return getFromStorage<Promotion>(STORAGE_KEYS.PROMOTIONS);
}

export function getPromotionsByOrg(orgId: string): Promotion[] {
  return getPromotions().filter((p) => p.orgId === orgId);
}

export function getPromotionById(id: string): Promotion | undefined {
  return getPromotions().find((p) => p.id === id);
}

export function createPromotion(data: Omit<Promotion, "id" | "createdAt" | "updatedAt" | "metrics">): Promotion {
  const promotions = getPromotions();
  const now = new Date().toISOString();
  const promotion: Promotion = {
    ...data,
    id: generateId("prm"),
    metrics: {
      impressions: 0,
      taps: 0,
      conversions: 0,
      spend: 0,
      byDay: [],
    },
    createdAt: now,
    updatedAt: now,
  };
  promotions.push(promotion);
  saveToStorage(STORAGE_KEYS.PROMOTIONS, promotions);
  return promotion;
}

export function updatePromotion(id: string, updates: Partial<Promotion>): Promotion | undefined {
  const promotions = getPromotions();
  const index = promotions.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  promotions[index] = {
    ...promotions[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveToStorage(STORAGE_KEYS.PROMOTIONS, promotions);
  return promotions[index];
}

export function deletePromotion(id: string): boolean {
  const promotions = getPromotions();
  const index = promotions.findIndex((p) => p.id === id);
  if (index === -1) return false;
  promotions.splice(index, 1);
  saveToStorage(STORAGE_KEYS.PROMOTIONS, promotions);
  return true;
}

// Invoices
export function getInvoices(): Invoice[] {
  return getFromStorage<Invoice>(STORAGE_KEYS.INVOICES);
}

export function getInvoicesByOrg(orgId: string): Invoice[] {
  return getInvoices().filter((i) => i.orgId === orgId);
}

export function getInvoiceById(id: string): Invoice | undefined {
  return getInvoices().find((i) => i.id === id);
}

// Ingredients (read-only from seed)
export function getIngredients(): FoodFixIngredient[] {
  return getFromStorage<FoodFixIngredient>(STORAGE_KEYS.INGREDIENTS);
}

export function getIngredientById(id: string): FoodFixIngredient | undefined {
  return getIngredients().find((i) => i.id === id);
}

export function getIngredientsByIds(ids: string[]): FoodFixIngredient[] {
  const ingredients = getIngredients();
  return ids.map((id) => ingredients.find((i) => i.id === id)).filter(Boolean) as FoodFixIngredient[];
}

// Shop Ingredients (read-only from seed)
export function getShopIngredients(): ShopIngredient[] {
  return getFromStorage<ShopIngredient>(STORAGE_KEYS.SHOP_INGREDIENTS);
}

export function getShopIngredientById(id: string): ShopIngredient | undefined {
  return getShopIngredients().find((s) => s.id === id);
}

export function getShopIngredientsByIds(ids: string[]): ShopIngredient[] {
  const shopIngredients = getShopIngredients();
  return ids.map((id) => shopIngredients.find((s) => s.id === id)).filter(Boolean) as ShopIngredient[];
}

// Mock orchestration — instantly sets product as "ready"
export function runOrchestration(productId: string): Product | undefined {
  return updateProduct(productId, { orchestrationStatus: "ready" });
}
