export type MealSlot = "breakfast" | "lunch" | "dinner" | "snack";

export type FridgeCategory = "fridge" | "freezer" | "pantry";

export type Ingredient = {
  /** Base amount for the recipe's stated servings. */
  amount?: number;
  /** Translation key such as "g", "tbsp", "cloves". */
  unit?: string;
  name: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  /** Canonical tag keys, translated with `tag.<key>`. */
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  notes?: string;
  addedBy: string;
  sourceUrl?: string;
  sourceLabel?: string;
  cover: "bowl" | "tart" | "bake" | "soup" | "jar" | "bread";
  accent: "terracotta" | "sage" | "butter" | "blush";
  lastCooked?: string;
};

export type FridgeItem = {
  id: string;
  name: string;
  amount?: number;
  unit?: string;
  category: FridgeCategory;
  expiresOn?: string;
  addedBy?: string;
};

export type PlanEntry = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  slot: MealSlot;
  recipeId: string;
  servings?: number;
};

export type JournalEntry = {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  kind: "note" | "link" | "cooked";
  title: string;
  body?: string;
  url?: string;
  platform?: "youtube" | "pinterest" | "instagram" | "web";
  recipeId?: string;
  author: string;
};

export type HouseholdMember = {
  id: string;
  name: string;
  role: string;
};
