// Client-side access to the shared kitchen. Every read and write is scoped by
// the database's row-level security to the signed-in member's household.

import { supabase } from "@/integrations/supabase/client";
import type {
  FridgeCategory,
  FridgeInput,
  ImportResult,
  Ingredient,
  JournalEntry,
  JournalInput,
  MealSlot,
  PlanEntry,
  Recipe,
  RecipeInput,
} from "@/lib/kitchen/types";

export const PHOTO_BUCKET = "recipe-photos";
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

export type KitchenHousehold = {
  id: string;
  name: string;
  inviteCode: string;
};

export type KitchenMember = {
  userId: string;
  name: string;
  joinedAt: string;
  isYou: boolean;
};

export type KitchenData = {
  household: KitchenHousehold | null;
  members: KitchenMember[];
  recipes: Recipe[];
  fridge: FridgeItemRow[];
  plan: PlanEntry[];
  journal: JournalEntry[];
};

export type FridgeItemRow = {
  id: string;
  name: string;
  amount?: number;
  unit?: string;
  category: FridgeCategory;
  expiresOn?: string;
  addedBy?: string;
};

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function mapIngredients(value: unknown): Ingredient[] {
  return asArray(value)
    .map((item) => (item ?? {}) as Record<string, unknown>)
    .map((item) => ({
      name: typeof item.name === "string" ? item.name : "",
      amount: typeof item.amount === "number" ? item.amount : undefined,
      unit: typeof item.unit === "string" && item.unit ? item.unit : undefined,
    }))
    .filter((item) => item.name);
}

function mapSteps(value: unknown): string[] {
  return asArray(value).filter((step): step is string => typeof step === "string" && step.trim().length > 0);
}

type RecipeRow = {
  id: string;
  title: string;
  description: string;
  servings: number;
  prep_minutes: number;
  cook_minutes: number;
  tags: string[] | null;
  ingredients: unknown;
  steps: unknown;
  notes: string | null;
  added_by_name: string;
  source_url: string | null;
  source_platform: string | null;
  image_path: string | null;
  created_at: string;
};

function mapRecipe(row: RecipeRow): Recipe {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    servings: row.servings,
    prepMinutes: row.prep_minutes,
    cookMinutes: row.cook_minutes,
    tags: row.tags ?? [],
    ingredients: mapIngredients(row.ingredients),
    steps: mapSteps(row.steps),
    notes: row.notes ?? undefined,
    addedBy: row.added_by_name,
    sourceUrl: row.source_url ?? undefined,
    sourcePlatform: row.source_platform ?? undefined,
    imagePath: row.image_path ?? undefined,
    createdAt: row.created_at,
  };
}

type PlanRow = {
  id: string;
  plan_date: string;
  slot: string;
  recipe_id: string;
  servings: number | null;
};

type JournalRow = {
  id: string;
  entry_date: string;
  kind: string;
  title: string;
  body: string | null;
  url: string | null;
  platform: string | null;
  recipe_id: string | null;
  author_name: string;
};

function errorMessage(error: { message?: string } | null): string {
  return error?.message ?? "The kitchen could not answer.";
}

export async function loadKitchen(): Promise<KitchenData> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) throw new Error("Your session has ended. Sign in again.");
  const userId = userData.user.id;

  const { data: memberships, error: memberError } = await supabase
    .from("household_members")
    .select("household_id, display_name, joined_at")
    .eq("user_id", userId);
  if (memberError) throw new Error(errorMessage(memberError));

  if (!memberships?.length) {
    return { household: null, members: [], recipes: [], fridge: [], plan: [], journal: [] };
  }

  const householdId = memberships[0].household_id;

  const [householdResult, membersResult, recipesResult, fridgeResult, planResult, journalResult] = await Promise.all([
    supabase.from("households").select("id,name,invite_code").eq("id", householdId).maybeSingle(),
    supabase
      .from("household_members")
      .select("user_id,display_name,joined_at")
      .eq("household_id", householdId)
      .order("joined_at", { ascending: true }),
    supabase
      .from("recipes")
      .select(
        "id,title,description,servings,prep_minutes,cook_minutes,tags,ingredients,steps,notes,added_by_name,source_url,source_platform,image_path,created_at",
      )
      .eq("household_id", householdId)
      .order("created_at", { ascending: false }),
    supabase
      .from("fridge_items")
      .select("id,name,amount,unit,category,expires_on,added_by")
      .eq("household_id", householdId)
      .order("created_at", { ascending: true }),
    supabase
      .from("plan_entries")
      .select("id,plan_date,slot,recipe_id,servings")
      .eq("household_id", householdId),
    supabase
      .from("journal_entries")
      .select("id,entry_date,kind,title,body,url,platform,recipe_id,author_name")
      .eq("household_id", householdId)
      .order("entry_date", { ascending: false })
      .order("created_at", { ascending: false }),
  ]);

  const failure =
    householdResult.error ?? membersResult.error ?? recipesResult.error ?? fridgeResult.error ?? planResult.error ?? journalResult.error;
  if (failure) throw new Error(errorMessage(failure));

  const household = householdResult.data
    ? { id: householdResult.data.id, name: householdResult.data.name, inviteCode: householdResult.data.invite_code }
    : null;

  const members: KitchenMember[] = (membersResult.data ?? []).map((member) => ({
    userId: member.user_id,
    name: member.display_name,
    joinedAt: member.joined_at,
    isYou: member.user_id === userId,
  }));

  const recipes = (recipesResult.data ?? []).map((row) => mapRecipe(row as RecipeRow));

  const fridge: FridgeItemRow[] = (fridgeResult.data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    amount: row.amount ?? undefined,
    unit: row.unit ?? undefined,
    category: row.category as FridgeCategory,
    expiresOn: row.expires_on ?? undefined,
    addedBy: row.added_by ?? undefined,
  }));

  const plan: PlanEntry[] = (planResult.data ?? []).map((row) => ({
    id: row.id,
    date: row.plan_date,
    slot: row.slot as MealSlot,
    recipeId: row.recipe_id,
    servings: row.servings ?? undefined,
  }));

  const journal: JournalEntry[] = (journalResult.data ?? []).map((row: JournalRow) => ({
    id: row.id,
    date: row.entry_date,
    kind: (row.kind === "link" || row.kind === "cooked" ? row.kind : "note") as JournalEntry["kind"],
    title: row.title,
    body: row.body ?? undefined,
    url: row.url ?? undefined,
    platform: row.platform ?? undefined,
    recipeId: row.recipe_id ?? undefined,
    author: row.author_name,
  }));

  // Attach the most recent "I cooked this" date without a second column.
  const cooked = new Map<string, string>();
  for (const entry of journal) {
    if (entry.kind === "cooked" && entry.recipeId) {
      const current = cooked.get(entry.recipeId);
      if (!current || entry.date > current) cooked.set(entry.recipeId, entry.date);
    }
  }
  for (const recipe of recipes) recipe.lastCooked = cooked.get(recipe.id);

  return { household, members, recipes, fridge, plan, journal };
}

async function requireContext() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw new Error("Your session has ended. Sign in again.");
  const { data: membership, error: membershipError } = await supabase
    .from("household_members")
    .select("household_id, display_name")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (membershipError) throw new Error(errorMessage(membershipError));
  if (!membership) throw new Error("You are not in a kitchen yet.");
  return { userId: data.user.id, displayName: membership.display_name, householdId: membership.household_id };
}

export async function createKitchen(kitchenName: string, memberName: string): Promise<void> {
  const { error } = await supabase.rpc("create_kitchen", { kitchen_name: kitchenName, member_name: memberName });
  if (error) throw new Error(error.message);
}

export async function joinKitchen(code: string, memberName: string): Promise<void> {
  const { error } = await supabase.rpc("join_kitchen", { code, member_name: memberName });
  if (error) {
    if (error.message.includes("invite_not_found")) throw new Error("That invite code doesn't match a kitchen.");
    if (error.message.includes("already_in_kitchen")) throw new Error("You're already in a kitchen.");
    throw new Error(error.message);
  }
}

export async function regenerateInviteCode(householdId: string): Promise<string> {
  const { data, error } = await supabase.rpc("regenerate_invite_code", { target: householdId });
  if (error) throw new Error(error.message);
  return data as string;
}

const signedCache = new Map<string, { url: string; expiresAt: number }>();

export async function getPhotoUrl(path: string): Promise<string | null> {
  const cached = signedCache.get(path);
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.url;
  const { data, error } = await supabase.storage.from(PHOTO_BUCKET).createSignedUrl(path, 60 * 60 * 6);
  if (error || !data?.signedUrl) return null;
  signedCache.set(path, { url: data.signedUrl, expiresAt: Date.now() + 60 * 60 * 6 * 1000 });
  return data.signedUrl;
}

async function uploadPhoto(householdId: string, file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Choose a JPG, PNG, WebP or HEIC photo.");
  }
  if (file.size > MAX_PHOTO_BYTES) {
    throw new Error("That photo is larger than 10 MB. Try a smaller one.");
  }
  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const objectPath = `${householdId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(objectPath, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  return objectPath;
}

function recipeRow(input: RecipeInput, householdId: string, userId: string, displayName: string, imagePath: string | null) {
  return {
    household_id: householdId,
    title: input.title.trim(),
    description: input.description.trim(),
    servings: Math.max(1, Math.min(50, Math.round(input.servings))),
    prep_minutes: Math.max(0, Math.min(600, Math.round(input.prepMinutes))),
    cook_minutes: Math.max(0, Math.min(600, Math.round(input.cookMinutes))),
    tags: input.tags,
    ingredients: input.ingredients as unknown as never,
    steps: input.steps as unknown as never,
    notes: input.notes?.trim() || null,
    source_url: input.sourceUrl?.trim() || null,
    source_platform: input.sourcePlatform || null,
    added_by: userId,
    added_by_name: displayName,
    ...(imagePath ? { image_path: imagePath } : {}),
  };
}

export async function createRecipe(input: RecipeInput, photo?: File | null): Promise<void> {
  const { userId, displayName, householdId } = await requireContext();
  const imagePath = photo ? await uploadPhoto(householdId, photo) : null;
  const { error } = await supabase.from("recipes").insert(recipeRow(input, householdId, userId, displayName, imagePath));
  if (error) {
    if (imagePath) await supabase.storage.from(PHOTO_BUCKET).remove([imagePath]);
    throw new Error(error.message);
  }
}

export async function updateRecipe(recipeId: string, input: RecipeInput, photo?: File | null): Promise<void> {
  const { userId, displayName, householdId } = await requireContext();
  const imagePath = photo ? await uploadPhoto(householdId, photo) : null;
  const { error } = await supabase
    .from("recipes")
    .update({ ...recipeRow(input, householdId, userId, displayName, imagePath), updated_at: new Date().toISOString() })
    .eq("id", recipeId);
  if (error) {
    if (imagePath) await supabase.storage.from(PHOTO_BUCKET).remove([imagePath]);
    throw new Error(error.message);
  }
}

export async function deleteRecipe(recipeId: string): Promise<void> {
  await supabase.from("plan_entries").delete().eq("recipe_id", recipeId);
  await supabase.from("journal_entries").update({ recipe_id: null }).eq("recipe_id", recipeId);
  const { error } = await supabase.from("recipes").delete().eq("id", recipeId);
  if (error) throw new Error(error.message);
}

export async function addFridgeItem(input: FridgeInput): Promise<void> {
  const { userId, displayName, householdId } = await requireContext();
  const { error } = await supabase.from("fridge_items").insert({
    household_id: householdId,
    name: input.name.trim(),
    amount: input.amount ?? null,
    unit: input.unit ?? null,
    category: input.category,
    expires_on: input.expiresOn || null,
    added_by: userId,
    added_by_name: displayName,
  });
  if (error) throw new Error(error.message);
}

export async function deleteFridgeItem(id: string): Promise<void> {
  const { error } = await supabase.from("fridge_items").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function assignPlanEntry(input: {
  date: string;
  slot: MealSlot;
  recipeId: string;
  servings?: number;
}): Promise<void> {
  const { householdId } = await requireContext();
  const { error } = await supabase.from("plan_entries").upsert(
    {
      household_id: householdId,
      plan_date: input.date,
      slot: input.slot,
      recipe_id: input.recipeId,
      servings: input.servings ?? null,
    },
    { onConflict: "household_id,plan_date,slot" },
  );
  if (error) throw new Error(error.message);
}

export async function removePlanEntry(id: string): Promise<void> {
  const { error } = await supabase.from("plan_entries").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function addJournalEntry(input: JournalInput): Promise<void> {
  const { userId, displayName, householdId } = await requireContext();
  const { error } = await supabase.from("journal_entries").insert({
    household_id: householdId,
    entry_date: input.date,
    kind: input.kind,
    title: input.title.trim(),
    body: input.body?.trim() || null,
    url: input.url?.trim() || null,
    platform: input.platform || null,
    recipe_id: input.recipeId || null,
    author_id: userId,
    author_name: displayName,
  });
  if (error) throw new Error(error.message);
}

export async function deleteJournalEntry(id: string): Promise<void> {
  const { error } = await supabase.from("journal_entries").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function logCooked(recipeId: string, title: string, body?: string): Promise<void> {
  const { userId, displayName, householdId } = await requireContext();
  const today = new Date();
  const date = `${today.getFullYear()}-${`${today.getMonth() + 1}`.padStart(2, "0")}-${`${today.getDate()}`.padStart(2, "0")}`;
  const { error } = await supabase.from("journal_entries").insert({
    household_id: householdId,
    entry_date: date,
    kind: "cooked",
    title,
    body: body?.trim() || null,
    recipe_id: recipeId,
    author_id: userId,
    author_name: displayName,
  });
  if (error) throw new Error(error.message);
}

export async function importFromLink(url: string, text: string): Promise<ImportResult> {
  const { data, error } = await supabase.functions.invoke("import-recipe", { body: { url, text } });

  if (error) {
    let message = error.message;
    const context = (error as { context?: Response }).context;
    if (context && typeof context.json === "function") {
      try {
        const body = (await context.json()) as { error?: { message?: string } };
        message = body.error?.message ?? message;
      } catch {
        // Keep the SDK message.
      }
    }
    throw new Error(message);
  }

  const result = data as ImportResult | null;
  if (!result) throw new Error("The recipe reader returned nothing. Try again.");
  return result;
}
