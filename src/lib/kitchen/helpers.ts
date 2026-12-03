import type { FridgeItem, Ingredient, PlanEntry, Recipe } from "./types";

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1, 12, 0, 0, 0);
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export function todayISO(): string {
  return toISODate(new Date());
}

/** Monday-first week start. */
export function weekStartISO(iso: string): string {
  const date = parseISODate(iso);
  const day = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - day);
  return toISODate(date);
}

export function getWeekDays(anchorISO: string): string[] {
  const start = weekStartISO(anchorISO);
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

export function formatWeekday(lang: string, iso: string, style: "short" | "long" = "short"): string {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { weekday: style }).format(parseISODate(iso));
}

export function formatDayNumber(iso: string): string {
  return `${parseISODate(iso).getDate()}`;
}

export function formatLongDate(lang: string, iso: string): string {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(parseISODate(iso));
}

export function formatShortDate(lang: string, iso: string): string {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
  }).format(parseISODate(iso));
}

export function daysUntil(iso: string, fromISO = todayISO()): number {
  const diff = parseISODate(iso).getTime() - parseISODate(fromISO).getTime();
  return Math.round(diff / 86_400_000);
}

const FRACTIONS: Array<[number, string]> = [
  [0.25, "¼"],
  [0.5, "½"],
  [0.75, "¾"],
  [0.33, "⅓"],
  [0.66, "⅔"],
];

/** 1.5 -> "1½", 0.5 -> "½", 250 -> "250". */
export function formatAmount(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  const whole = Math.floor(rounded);
  const rest = Math.round((rounded - whole) * 100) / 100;
  const fraction = FRACTIONS.find(([fractionValue]) => Math.abs(fractionValue - rest) < 0.02)?.[1];
  if (fraction) return whole > 0 ? `${whole}${fraction}` : fraction;
  const fixed = Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1).replace(".", ",");
  return fixed;
}

export function scaleIngredients(ingredients: Ingredient[], baseServings: number, targetServings: number): Ingredient[] {
  if (!baseServings || baseServings === targetServings) return ingredients;
  const factor = targetServings / baseServings;
  return ingredients.map((ingredient) => ({
    ...ingredient,
    amount: ingredient.amount === undefined ? undefined : ingredient.amount * factor,
  }));
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function singular(value: string): string {
  return value.endsWith("s") && value.length > 4 ? value.slice(0, -1) : value;
}

/** Loose but predictable: names match when one normalized name contains the other. */
export function sameIngredient(a: string, b: string): boolean {
  const left = singular(normalize(a));
  const right = singular(normalize(b));
  if (!left || !right) return false;
  return left.includes(right) || right.includes(left);
}

export type RecipeAvailability = {
  recipe: Recipe;
  have: string[];
  missing: string[];
  ratio: number;
};

export function recipeAvailability(recipe: Recipe, fridge: FridgeItem[]): RecipeAvailability {
  const have: string[] = [];
  const missing: string[] = [];
  for (const ingredient of recipe.ingredients) {
    const inFridge = fridge.some((item) => sameIngredient(item.name, ingredient.name));
    if (inFridge) have.push(ingredient.name);
    else missing.push(ingredient.name);
  }
  return {
    recipe,
    have,
    missing,
    ratio: recipe.ingredients.length ? have.length / recipe.ingredients.length : 0,
  };
}

export function rankByFridge(recipes: Recipe[], fridge: FridgeItem[]): RecipeAvailability[] {
  return recipes
    .map((recipe) => recipeAvailability(recipe, fridge))
    .filter((match) => match.have.length > 0)
    .sort((a, b) => b.ratio - a.ratio || b.have.length - a.have.length);
}

export type ShoppingItem = {
  key: string;
  name: string;
  amount?: number;
  unit?: string;
  recipes: string[];
  inFridge: boolean;
};

export function buildShoppingList(
  plan: PlanEntry[],
  recipes: Recipe[],
  fridge: FridgeItem[],
): ShoppingItem[] {
  const byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const items = new Map<string, ShoppingItem>();

  for (const entry of plan) {
    const recipe = byId.get(entry.recipeId);
    if (!recipe) continue;
    const targetServings = entry.servings ?? recipe.servings;
    const scaled = scaleIngredients(recipe.ingredients, recipe.servings, targetServings);
    for (const ingredient of scaled) {
      const key = `${normalize(ingredient.name)}|${ingredient.unit ?? ""}`;
      const existing = items.get(key);
      if (existing) {
        existing.amount = (existing.amount ?? 0) + (ingredient.amount ?? 0);
        if (!existing.recipes.includes(recipe.title)) existing.recipes.push(recipe.title);
      } else {
        items.set(key, {
          key,
          name: ingredient.name,
          amount: ingredient.amount,
          unit: ingredient.unit,
          recipes: [recipe.title],
          inFridge: fridge.some((item) => sameIngredient(item.name, ingredient.name)),
        });
      }
    }
  }

  return [...items.values()]
    .map((item) => ({ ...item, amount: item.amount ? Math.round(item.amount * 100) / 100 : undefined }))
    .sort((a, b) => Number(a.inFridge) - Number(b.inFridge) || a.name.localeCompare(b.name));
}

export function expiringSoon(fridge: FridgeItem[], withinDays = 4): FridgeItem[] {
  return fridge
    .filter((item) => item.expiresOn && daysUntil(item.expiresOn) <= withinDays)
    .sort((a, b) => (a.expiresOn ?? "").localeCompare(b.expiresOn ?? ""));
}
