export const RECIPE_CATEGORIES = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snacks",
  "Desserts",
  "Drinks",
  "Appetizers",
] as const;

export const INGREDIENT_CATEGORIES = [
  "Vegetables",
  "Fruits",
  "Meat & Poultry",
  "Seafood",
  "Dairy",
  "Grains",
  "Spices & Herbs",
  "Oils & Sauces",
] as const;

export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number];
export type IngredientCategory = (typeof INGREDIENT_CATEGORIES)[number];
