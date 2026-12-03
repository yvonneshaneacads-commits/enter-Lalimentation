"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { useKitchen } from "@/components/kitchen/kitchen-provider";

import { RecipeCard } from "@/components/kitchen/recipe-card";
import { RecipeComposer } from "@/components/kitchen/recipe-composer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function RecipeBrowser({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const { recipes } = useKitchen();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");

  const tags = useMemo(
    () => Array.from(new Set(recipes.flatMap((recipe) => recipe.tags))).sort((a, b) => a.localeCompare(b)),
    [recipes],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      if (tag !== "all" && !recipe.tags.includes(tag)) return false;
      if (!needle) return true;
      return (
        recipe.title.toLowerCase().includes(needle) ||
        recipe.description.toLowerCase().includes(needle) ||
        recipe.tags.some((recipeTag) => recipeTag.includes(needle)) ||
        recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(needle))
      );
    });
  }, [query, recipes, tag]);

  return (
    <section aria-label={t("recipes.title")}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t("recipes.searchLabel")}
            placeholder={t("recipes.searchPlaceholder")}
            className="h-11 rounded-full bg-card pl-10 pr-10 text-sm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("recipes.empty.cta")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {t("recipes.count", { count: filtered.length })}
          </p>
          <RecipeComposer label={t("recipes.add")} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTag("all")}
          aria-pressed={tag === "all"}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
            tag === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
          )}
        >
          {t("recipes.filterAll")}
        </button>
        {tags.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTag(item === tag ? "all" : item)}
            aria-pressed={tag === item}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              tag === item
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {t(`tag.${item}`)}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard lang={lang} recipe={recipe} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="paper-dashed mt-6 px-6 py-14 text-center">
          <h2 className="font-display text-xl">{t("recipes.empty.title")}</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{t("recipes.empty.body")}</p>
          <Button
            variant="outline"
            className="mt-4 rounded-full bg-card"
            onClick={() => {
              setQuery("");
              setTag("all");
            }}
          >
            {t("recipes.empty.cta")}
          </Button>
        </div>
      )}
    </section>
  );
}
