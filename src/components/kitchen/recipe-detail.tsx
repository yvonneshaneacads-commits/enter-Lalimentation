"use client";

import { ArrowLeft, Check, Clock, ExternalLink, Minus, Plus, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useKitchen } from "@/components/kitchen/kitchen-provider";
import { RecipeComposer } from "@/components/kitchen/recipe-composer";
import { RecipeCover } from "@/components/kitchen/recipe-cover";
import { Button } from "@/components/ui/button";
import { languagePath } from "@/i18n/util";
import { formatAmount, formatShortDate, scaleIngredients } from "@/lib/kitchen/helpers";
import type { Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

function IngredientRow({ ingredient }: { ingredient: Recipe["ingredients"][number] }) {
  const { t } = useTranslation();
  const [checked, setChecked] = useState(false);
  const amount = ingredient.amount === undefined ? null : formatAmount(ingredient.amount);
  const unit = ingredient.unit ? t(`unit.${ingredient.unit}`) : null;

  return (
    <li>
      <label
        className={cn(
          "group flex cursor-pointer items-start gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-secondary/60",
          checked && "opacity-55",
        )}
      >
        <span
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
            checked ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background",
          )}
        >
          <input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} className="sr-only" />
          <Check className={cn("h-3.5 w-3.5", !checked && "opacity-0")} aria-hidden="true" />
        </span>
        <span className="flex-1 text-sm first-letter:uppercase">{ingredient.name}</span>
        {amount ? (
          <span className="shrink-0 text-sm font-semibold tabular-nums text-muted-foreground">
            {amount}
            {unit ? ` ${unit}` : ""}
          </span>
        ) : null}
      </label>
    </li>
  );
}

export function RecipeDetail({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const router = useRouter();
  const searchParams = useSearchParams();
  const recipe = kitchen.recipes.find((item) => item.id === searchParams.get("id"));
  const [servings, setServings] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [logging, setLogging] = useState(false);
  const backHref = languagePath(lang, "/recipes");

  if (!recipe) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-start px-4 py-24 md:px-6">
        <h1 className="text-3xl">{t("recipe.missing")}</h1>
        <p className="mt-2 text-muted-foreground">{t("recipe.missingBody")}</p>
        <Button asChild variant="outline" className="mt-6 rounded-full bg-card">
          <Link href={backHref}>
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
            {t("recipe.back")}
          </Link>
        </Button>
      </div>
    );
  }

  const effectiveServings = servings ?? recipe.servings;
  const scaled = scaleIngredients(recipe.ingredients, recipe.servings, effectiveServings);
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;

  const handleCooked = async () => {
    setLogging(true);
    try {
      await kitchen.logCooked(recipe);
      toast.success(t("recipe.logged"));
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("recipe.logError"));
    } finally {
      setLogging(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-4 md:px-6 md:pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("recipe.back")}
        </Link>
        <RecipeComposer
          recipe={recipe}
          label={t("composer.edit")}
          variant="outline"
          onDeleted={() => router.push(backHref)}
        />
      </div>

      <div className="mt-5 grid items-start gap-7 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="overflow-hidden rounded-[1.75rem] shadow-paper">
          <div className="aspect-[4/3]">
            <RecipeCover recipe={recipe} />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-soft"
              >
                {t(`tag.${tag}`)}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-[2.1rem] leading-[1.07] md:text-[2.7rem]">{recipe.title}</h1>
          {recipe.description ? (
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">{recipe.description}</p>
          ) : null}

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {[
              { label: t("recipe.prep"), value: `${recipe.prepMinutes} min` },
              { label: t("recipe.cook"), value: `${recipe.cookMinutes} min` },
              { label: t("recipe.total"), value: `${totalMinutes} min` },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/70 bg-card px-3 py-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</dt>
                <dd className="mt-0.5 font-display text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                {recipe.addedBy.charAt(0)}
              </span>
              {t("recipes.card.addedBy", { name: recipe.addedBy })}
            </span>
            {recipe.lastCooked ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {t("recipes.card.cooked", { date: formatShortDate(lang, recipe.lastCooked) })}
              </span>
            ) : null}
          </div>

          <div className="mt-6">
            <Button className="rounded-full px-5" onClick={() => void handleCooked()} disabled={logging}>
              <UtensilsCrossed className="mr-1.5 h-4 w-4" aria-hidden="true" />
              {t("recipe.cookedThis")}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
        <section aria-labelledby="ingredients-heading" className="paper-card p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id="ingredients-heading" className="font-display text-xl">
              {t("recipe.ingredients")}
            </h2>
            <div className="flex items-center gap-1 rounded-full border border-border bg-background px-1 py-1">
              <button
                type="button"
                onClick={() => setServings(Math.max(1, effectiveServings - 1))}
                aria-label={t("recipe.fewer")}
                className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-14 text-center text-sm font-semibold tabular-nums">
                {t("recipes.card.servings", { count: effectiveServings })}
              </span>
              <button
                type="button"
                onClick={() => setServings(effectiveServings + 1)}
                aria-label={t("recipe.more")}
                className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{t("recipe.scaleHint")}</p>
          {scaled.length ? (
            <ul className="mt-4 space-y-0.5">
              {scaled.map((ingredient) => (
                <IngredientRow key={`${ingredient.name}-${ingredient.amount ?? "x"}`} ingredient={ingredient} />
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">{t("recipe.noIngredients")}</p>
          )}
        </section>

        <section aria-labelledby="method-heading">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="method-heading" className="font-display text-xl">
              {t("recipe.method")}
            </h2>
            {recipe.steps.length ? (
              <p className="text-xs text-muted-foreground">
                {t("recipe.stepsDone", { done: done.size, total: recipe.steps.length })}
              </p>
            ) : null}
          </div>
          <ol className="mt-4 space-y-3">
            {recipe.steps.map((step, index) => {
              const complete = done.has(index);
              return (
                <li key={`${index}-${step.slice(0, 24)}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setDone((current) => {
                        const next = new Set(current);
                        if (next.has(index)) next.delete(index);
                        else next.add(index);
                        return next;
                      })
                    }
                    aria-pressed={complete}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors",
                      complete ? "border-sage bg-sage/40" : "border-border/70 bg-card hover:border-primary/30",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                        complete ? "bg-sage-foreground text-card" : "bg-secondary text-secondary-foreground",
                      )}
                    >
                      {complete ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                    </span>
                    <span className={cn("pt-1 text-sm leading-relaxed", complete && "text-muted-foreground")}>{step}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {recipe.notes ? (
            <div className="mt-5 rounded-2xl bg-blush/70 px-5 py-4">
              <p className="small-caps text-blush-foreground/80">{t("recipe.notes")}</p>
              <p className="mt-1.5 font-display text-lg leading-snug text-blush-foreground">“{recipe.notes}”</p>
            </div>
          ) : null}

          {recipe.sourceUrl ? (
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{recipe.sourceUrl}</span>
            </a>
          ) : null}
        </section>
      </div>
    </div>
  );
}
