export type MealSlot = "breakfast" | "lunch" | "dinner" | "snack";

export type FridgeCategory = "fridge" | "freezer" | "pantry";

export type Ingredient = {
  /** Base amount for the recipe's stated servings. */
  amount?: number;
  /** Unit key such as "g", "tbsp", "cloves". */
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
  sourcePlatform?: string;
  imagePath?: string;
  createdAt?: string;
  lastCooked?: string;
};

export type RecipeInput = {
  title: string;
  description: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  notes?: string;
  sourceUrl?: string;
  sourcePlatform?: string;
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

export type FridgeInput = {
  name: string;
  amount?: number;
  unit?: string;
  category: FridgeCategory;
  expiresOn?: string;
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
  platform?: string;
  recipeId?: string;
  author: string;
};

export type JournalInput = {
  date: string;
  kind: "note" | "link" | "cooked";
  title: string;
  body?: string;
  url?: string;
  platform?: string;
  recipeId?: string;
};

export type HouseholdMember = {
  id: string;
  name: string;
  role?: string;
};

export type ImportedDraft = RecipeInput & {
  sourceUrl: string;
  sourcePlatform: string;
  sourceTitle?: string | null;
  imageUrl: string | null;
};

export type ImportResult =
  | { ok: true; draft: ImportedDraft; source: { title: string | null; site: string | null } }
  | { ok: false; reason: "needs_text"; message: string; source: { title: string | null; site: string | null } };
