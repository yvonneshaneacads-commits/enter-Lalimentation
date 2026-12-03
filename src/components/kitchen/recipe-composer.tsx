"use client";

import { ImagePlus, Info, Link2, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { RecipeCover } from "@/components/kitchen/recipe-cover";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useKitchen } from "@/components/kitchen/kitchen-provider";
import type { ImportedDraft, Ingredient, Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const TAGS = [
  "dinner",
  "lunch",
  "breakfast",
  "dessert",
  "vegetarian",
  "one pot",
  "sunday",
  "quick",
  "freezer friendly",
  "to share",
  "make ahead",
  "baking",
  "weekend",
  "no cook",
];

const UNIT_ALIASES: Record<string, string> = {
  g: "g",
  gr: "g",
  gramme: "g",
  grammes: "g",
  grams: "g",
  kg: "kg",
  kilo: "kg",
  kilos: "kg",
  ml: "ml",
  cl: "ml",
  l: "l",
  litre: "l",
  litres: "l",
  liter: "l",
  liters: "l",
  tbsp: "tbsp",
  "c.à.s": "tbsp",
  cas: "tbsp",
  "cuillère": "tbsp",
  tsp: "tsp",
  "c.à.c": "tsp",
  cac: "tsp",
  gousse: "cloves",
  gousses: "cloves",
  clove: "cloves",
  cloves: "cloves",
  branche: "sprigs",
  branches: "sprigs",
  sprig: "sprigs",
  sprigs: "sprigs",
  tête: "head",
  tete: "head",
  head: "head",
  bouteille: "bottle",
  bottle: "bottle",
  feuille: "sheet",
  feuilles: "sheet",
  sheet: "sheet",
};

function parseAmountToken(token: string): number | undefined {
  if (token.includes("/")) {
    const [top, bottom] = token.split("/").map(Number);
    if (Number.isFinite(top) && Number.isFinite(bottom) && bottom !== 0) return top / bottom;
    return undefined;
  }
  const value = Number(token.replace(",", "."));
  return Number.isFinite(value) ? value : undefined;
}

export function parseIngredientLines(text: string): Ingredient[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 60)
    .map((line) => {
      const match = line.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s*(.*)$/);
      if (!match) return { name: line } as Ingredient;
      const amount = parseAmountToken(match[1]);
      const rest = match[2].trim();
      if (!rest) return { name: line } as Ingredient;
      const [first, ...others] = rest.split(/\s+/);
      const unitKey = first.toLowerCase().replace(/[.,]$/, "");
      const unit = UNIT_ALIASES[unitKey];
      if (unit) {
        const name = others.join(" ").trim();
        return { amount, unit, name: name || rest } as Ingredient;
      }
      return { amount, name: rest } as Ingredient;
    });
}

export function parseSteps(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^\s*\d+[.)]\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 40);
}

function ingredientLines(ingredients: Ingredient[]): string {
  return ingredients
    .map((ingredient) => {
      if (!ingredient.amount) return ingredient.name;
      const amount = Number.isInteger(ingredient.amount) ? `${ingredient.amount}` : `${ingredient.amount}`;
      return [amount, ingredient.unit, ingredient.name].filter(Boolean).join(" ");
    })
    .join("\n");
}

type FormState = {
  title: string;
  description: string;
  servings: string;
  prep: string;
  cook: string;
  ingredients: string;
  steps: string;
  notes: string;
};

const EMPTY_FORM: FormState = {
  title: "",
  description: "",
  servings: "4",
  prep: "15",
  cook: "30",
  ingredients: "",
  steps: "",
  notes: "",
};

export function RecipeComposer({
  recipe,
  label,
  variant = "default",
  initialLink,
  onDeleted,
}: {
  recipe?: Recipe;
  label?: string;
  variant?: "default" | "outline";
  initialLink?: string;
  onDeleted?: () => void;
}) {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"link" | "manual">("link");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [tags, setTags] = useState<string[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [source, setSource] = useState<{ url: string; platform: string } | null>(null);
  const [sourceTitle, setSourceTitle] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [pastedText, setPastedText] = useState("");
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const editing = Boolean(recipe);

  const reset = () => {
    if (recipe) {
      setForm({
        title: recipe.title,
        description: recipe.description,
        servings: `${recipe.servings}`,
        prep: `${recipe.prepMinutes}`,
        cook: `${recipe.cookMinutes}`,
        ingredients: ingredientLines(recipe.ingredients),
        steps: recipe.steps.join("\n"),
        notes: recipe.notes ?? "",
      });
      setTags(recipe.tags);
      setSource(recipe.sourceUrl ? { url: recipe.sourceUrl, platform: recipe.sourcePlatform ?? "web" } : null);
      setSourceTitle(null);
      setTab("manual");
    } else {
      setForm(EMPTY_FORM);
      setTags([]);
      setSource(null);
      setSourceTitle(null);
      setLink(initialLink ?? "");
      setPastedText("");
      setTab("link");
    }
    setPhoto(null);
    setError(null);
    setNotice(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  };

  useEffect(() => {
    if (open) reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, recipe?.id, initialLink]);

  useEffect(() => {
    if (!photo) return;
    const objectUrl = URL.createObjectURL(photo);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  const toggleTag = (tag: string) => {
    setTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag].slice(0, 5)));
  };

  const applyDraft = (draft: ImportedDraft) => {
    setForm({
      title: draft.title,
      description: draft.description,
      servings: `${draft.servings}`,
      prep: `${draft.prepMinutes}`,
      cook: `${draft.cookMinutes}`,
      ingredients: ingredientLines(draft.ingredients),
      steps: draft.steps.join("\n"),
      notes: "",
    });
    setTags(draft.tags);
    setSource({ url: draft.sourceUrl, platform: draft.sourcePlatform });
    setSourceTitle(draft.sourceTitle ?? null);
    setTab("manual");
  };

  const readLink = async () => {
    if (!link.trim()) {
      setError(t("composer.linkMissing"));
      return;
    }
    setReading(true);
    setError(null);
    setNotice(null);
    try {
      const result = await kitchen.importFromLink(link.trim(), pastedText);
      if (!result.ok) {
        const message = "message" in result && typeof result.message === "string" ? result.message : t("composer.needsText");
        setError(message);
        return;
      }
      applyDraft(result.draft);
      setNotice(t("composer.imported"));
      toast.success(t("composer.imported"));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("composer.readError"));
    } finally {
      setReading(false);
    }
  };

  const submit = async () => {
    const title = form.title.trim();
    if (!title) {
      setError(t("composer.errorTitle"));
      return;
    }
    const ingredients = parseIngredientLines(form.ingredients);
    const steps = parseSteps(form.steps);
    if (!ingredients.length && !steps.length) {
      setError(t("composer.errorSteps"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const input = {
        title,
        description: form.description.trim(),
        servings: Number.parseInt(form.servings, 10) || 4,
        prepMinutes: Number.parseInt(form.prep, 10) || 0,
        cookMinutes: Number.parseInt(form.cook, 10) || 0,
        tags,
        ingredients,
        steps,
        notes: form.notes.trim() || undefined,
        sourceUrl: source?.url,
        sourcePlatform: source?.platform,
      };
      if (recipe) {
        await kitchen.updateRecipe(recipe.id, input, photo);
      } else {
        await kitchen.createRecipe(input, photo);
      }
      toast.success(editing ? t("composer.updated") : t("composer.saved"));
      setOpen(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("composer.errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!recipe) return;
    if (!window.confirm(t("composer.deleteConfirm"))) return;
    setBusy(true);
    try {
      await kitchen.deleteRecipe(recipe.id);
      toast.success(t("composer.deleted"));
      setOpen(false);
      onDeleted?.();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("composer.errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  const coverRecipe = useMemo(
    () => ({ id: recipe?.id ?? "new-recipe", title: form.title || t("composer.photo"), imagePath: recipe?.imagePath }),
    [form.title, recipe?.id, recipe?.imagePath, t],
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button variant={variant} className="rounded-full px-5" aria-label={label ?? (recipe ? t("composer.edit") : t("composer.title"))}>
          {recipe ? null : <Plus className="mr-1 h-4 w-4" aria-hidden="true" />}
          {label ?? (recipe ? t("composer.edit") : t("composer.title"))}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-[1.5rem] border-border bg-card p-0 sm:max-w-2xl">
        <div className="border-b border-border/70 px-5 pb-4 pt-5 md:px-6">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl tracking-tight">
              {editing ? t("composer.editTitle") : t("composer.title")}
            </DialogTitle>
            <DialogDescription>{t("composer.description")}</DialogDescription>
          </DialogHeader>
        </div>

        <form
          className="px-5 py-5 md:px-6"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          <Tabs value={tab} onValueChange={(value) => setTab(value as "link" | "manual")}>
            <TabsList className="mb-5 h-auto w-full justify-start gap-1 rounded-full bg-muted p-1">
              <TabsTrigger value="link" className="rounded-full px-4 py-2 text-[13px]">
                <Link2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
                {t("composer.tabLink")}
              </TabsTrigger>
              <TabsTrigger value="manual" className="rounded-full px-4 py-2 text-[13px]">
                {t("composer.tabManual")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="link" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipe-link">{t("composer.linkLabel")}</Label>
                <Input
                  id="recipe-link"
                  type="url"
                  inputMode="url"
                  value={link}
                  onChange={(event) => setLink(event.target.value)}
                  placeholder={t("composer.linkPlaceholder")}
                  className="h-11 rounded-xl bg-background"
                />
                <p className="text-xs text-muted-foreground">{t("composer.linkHelp")}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipe-paste">{t("composer.pasteLabel")}</Label>
                <Textarea
                  id="recipe-paste"
                  rows={4}
                  value={pastedText}
                  onChange={(event) => setPastedText(event.target.value)}
                  placeholder={t("composer.pastePlaceholder")}
                  className="rounded-xl bg-background"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" onClick={() => void readLink()} disabled={reading} className="rounded-full px-5">
                  {reading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  )}
                  {reading ? t("composer.reading") : t("composer.readLink")}
                </Button>
                <span className="text-[12px] text-muted-foreground">YouTube · Pinterest · Instagram · web</span>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-border/70 bg-secondary/40 px-3 py-2.5 text-[12px] text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {t("landing.import.note")}
              </div>
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              {source ? (
                <div className="flex flex-wrap items-center gap-2 rounded-xl bg-sage/40 px-3 py-2 text-[12px] text-sage-foreground">
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-semibold">{t("composer.source")}</span>
                  <a href={source.url} target="_blank" rel="noreferrer noopener" className="truncate underline underline-offset-2">
                    {sourceTitle ?? source.url}
                  </a>
                </div>
              ) : null}

              <div className="flex items-center gap-3">
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-border/70">
                  {preview ? (
                    <img src={preview} alt="" width={192} height={160} className="h-full w-full object-cover" />
                  ) : (
                    <RecipeCover recipe={coverRecipe} />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{t("composer.photo")}</p>
                  <p className="text-[11px] text-muted-foreground">{t("composer.photoHint")}</p>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                    className="sr-only"
                    onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-2 rounded-full bg-card"
                    onClick={() => fileRef.current?.click()}
                  >
                    <ImagePlus className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    {preview ? t("composer.photoReplace") : t("composer.photoChoose")}
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="manual-title">{t("composer.titleLabel")}</Label>
                  <Input
                    id="manual-title"
                    value={form.title}
                    onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                    placeholder={t("composer.titlePlaceholder")}
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="manual-description">{t("composer.descLabel")}</Label>
                  <Input
                    id="manual-description"
                    value={form.description}
                    onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                    placeholder={t("composer.descPlaceholder")}
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3 sm:col-span-2">
                  <div className="space-y-2">
                    <Label htmlFor="manual-servings">{t("composer.servings")}</Label>
                    <Input
                      id="manual-servings"
                      type="number"
                      min={1}
                      max={50}
                      value={form.servings}
                      onChange={(event) => setForm((current) => ({ ...current, servings: event.target.value }))}
                      className="rounded-xl bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-prep">{t("composer.prep")}</Label>
                    <Input
                      id="manual-prep"
                      type="number"
                      min={0}
                      value={form.prep}
                      onChange={(event) => setForm((current) => ({ ...current, prep: event.target.value }))}
                      className="rounded-xl bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-cook">{t("composer.cook")}</Label>
                    <Input
                      id="manual-cook"
                      type="number"
                      min={0}
                      value={form.cook}
                      onChange={(event) => setForm((current) => ({ ...current, cook: event.target.value }))}
                      className="rounded-xl bg-background"
                    />
                  </div>
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold">{t("composer.tags")}</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={tags.includes(tag)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors",
                        tags.includes(tag)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t(`tag.${tag}`)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="space-y-2">
                <Label htmlFor="manual-ingredients">{t("composer.ingredients")}</Label>
                <Textarea
                  id="manual-ingredients"
                  rows={4}
                  value={form.ingredients}
                  onChange={(event) => setForm((current) => ({ ...current, ingredients: event.target.value }))}
                  placeholder={t("composer.ingredientsHint")}
                  className="rounded-xl bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="manual-steps">{t("composer.steps")}</Label>
                <Textarea
                  id="manual-steps"
                  rows={5}
                  value={form.steps}
                  onChange={(event) => setForm((current) => ({ ...current, steps: event.target.value }))}
                  placeholder={t("composer.stepsHint")}
                  className="rounded-xl bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="manual-notes">{t("composer.notesLabel")}</Label>
                <Textarea
                  id="manual-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                  placeholder={t("composer.notesPlaceholder")}
                  className="rounded-xl bg-background"
                />
              </div>
            </TabsContent>
          </Tabs>

          {notice ? (
            <p role="status" className="mt-4 rounded-xl bg-sage/50 px-3 py-2 text-[13px] text-sage-foreground">
              {notice}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
              {error}
            </p>
          ) : null}

          <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <DialogClose asChild>
                <Button type="button" variant="ghost" className="rounded-full">
                  {t("composer.cancel")}
                </Button>
              </DialogClose>
              {recipe ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => void remove()}
                  className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  {t("composer.delete")}
                </Button>
              ) : null}
            </div>
            <Button type="submit" disabled={busy} className="rounded-full px-6">
              {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {busy ? t("composer.saving") : t("composer.save")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
