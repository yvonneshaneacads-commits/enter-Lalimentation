"use client";

import { Clock, Plus, Users } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { FoodArt } from "@/components/kitchen/food-art";
import { languagePath } from "@/i18n/util";
import { formatShortDate } from "@/lib/kitchen/helpers";
import type { Recipe } from "@/lib/kitchen/types";

export function RecipeCard({ lang, recipe }: { lang: string; recipe: Recipe }) {
  const { t } = useTranslation();
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const href = `${languagePath(lang, "/recipe")}?id=${recipe.id}`;

  return (
    <Link
      href={href}
      className="group paper-card flex h-full flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <FoodArt
          variant={recipe.cover}
          accent={recipe.accent}
          className="transition-transform duration-500 will-change-transform group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-soft backdrop-blur-sm">
          {t(`tag.${recipe.tags[0]}`)}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-card/85 px-2 py-1 text-[11px] font-semibold text-muted-foreground backdrop-blur-sm">
          {t("recipe.sample")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[1.15rem] leading-snug">{recipe.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{recipe.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t("recipes.card.minutes", { count: totalMinutes })}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            {t("recipes.card.servings", { count: recipe.servings })}
          </span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">
              {recipe.addedBy.charAt(0)}
            </span>
            {t("recipes.card.addedBy", { name: recipe.addedBy })}
          </span>
          {recipe.lastCooked ? (
            <span className="hidden text-right sm:block">
              {t("recipes.card.cooked", { date: formatShortDate(lang, recipe.lastCooked) })}
            </span>
          ) : (
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </div>
      </div>
    </Link>
  );
}
