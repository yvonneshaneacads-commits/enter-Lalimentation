"use client";

import { ArrowUpRight, Info, Leaf, Plus, Snowflake, Package } from "lucide-react";
import Link from "next/link";
import type { TFunction } from "i18next";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { FoodArt } from "@/components/kitchen/food-art";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { languagePath } from "@/i18n/util";
import {
  daysUntil,
  expiringSoon,
  formatAmount,
  formatShortDate,
  rankByFridge,
} from "@/lib/kitchen/helpers";
import type { FridgeCategory, FridgeItem, Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const categoryMeta: Array<{ key: FridgeCategory; Icon: typeof Leaf }> = [
  { key: "fridge", Icon: Leaf },
  { key: "freezer", Icon: Snowflake },
  { key: "pantry", Icon: Package },
];

function expiryLabel(t: TFunction, item: FridgeItem, lang: string) {
  if (!item.expiresOn) return null;
  const days = daysUntil(item.expiresOn);
  if (days < 0) return t("fridge.useBy", { date: formatShortDate(lang, item.expiresOn) });
  if (days === 0) return t("fridge.expiresToday");
  if (days === 1) return t("fridge.expiresTomorrow");
  return t("fridge.expiresIn", { count: days });
}

function amountLabel(t: TFunction, item: FridgeItem) {
  if (item.amount === undefined) return null;
  return `${formatAmount(item.amount)}${item.unit ? ` ${t(`unit.${item.unit}`)}` : ""}`;
}

export function FridgeView({
  lang,
  recipes,
  fridge,
}: {
  lang: string;
  recipes: Recipe[];
  fridge: FridgeItem[];
}) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<FridgeCategory>("fridge");
  const [attempted, setAttempted] = useState(false);
  const soon = expiringSoon(fridge);
  const matches = rankByFridge(recipes, fridge).slice(0, 3);

  return (
    <div className="space-y-7">
      <section aria-labelledby="fridge-add" className="paper-card p-5 md:p-6">
        <h2 id="fridge-add" className="font-display text-xl">
          {t("fridge.addTitle")}
        </h2>
        <form
          className="mt-3 flex flex-col gap-3 md:flex-row md:items-center"
          onSubmit={(event) => {
            event.preventDefault();
            setAttempted(true);
          }}
        >
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={t("fridge.addPlaceholder")}
            aria-label={t("fridge.addPlaceholder")}
            className="h-11 flex-1 rounded-full bg-background"
          />
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("fridge.addTitle")}>
            {categoryMeta.map(({ key }) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                aria-pressed={category === key}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                  category === key
                    ? "border-sage-foreground/30 bg-sage text-sage-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {t(`fridge.category.${key}`)}
              </button>
            ))}
          </div>
          <Button type="submit" className="h-11 rounded-full px-5">
            <Plus className="mr-1 h-4 w-4" aria-hidden="true" />
            {t("fridge.add")}
          </Button>
        </form>
        {attempted ? (
          <p role="status" className="mt-3 flex items-start gap-2 rounded-xl bg-secondary px-3 py-2 text-[13px] text-secondary-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {t("fridge.addDemo")}
          </p>
        ) : null}
      </section>

      {soon.length ? (
        <section aria-labelledby="use-soon" className="rounded-[1.5rem] border border-blush bg-blush/55 p-5 md:p-6">
          <h2 id="use-soon" className="font-display text-xl text-blush-foreground">
            {t("fridge.useSoon")}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {soon.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-2 rounded-full border border-blush-foreground/15 bg-card/80 px-3.5 py-1.5 text-sm text-blush-foreground"
              >
                <span className="font-semibold first-letter:uppercase">{item.name}</span>
                <span className="text-xs opacity-80">{expiryLabel(t, item, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="grid gap-5 md:grid-cols-3">
        {categoryMeta.map(({ key, Icon }) => {
          const items = fridge.filter((item) => item.category === key);
          return (
            <section key={key} aria-labelledby={`category-${key}`} className="paper-card p-4 md:p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 id={`category-${key}`} className="flex items-center gap-2 font-display text-lg">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage/70 text-sage-foreground">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {t(`fridge.category.${key}`)}
                </h2>
                <span className="text-xs text-muted-foreground">{t("fridge.items", { count: items.length })}</span>
              </div>
              {items.length ? (
                <ul className="mt-3 divide-y divide-border/70">
                  {items.map((item) => {
                    const expiry = expiryLabel(t, item, lang);
                    const urgent = item.expiresOn ? daysUntil(item.expiresOn) <= 2 : false;
                    return (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-2">
                        <span className="text-sm first-letter:uppercase">{item.name}</span>
                        <span className="flex items-center gap-2 text-right">
                          {expiry ? (
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                                urgent ? "bg-blush text-blush-foreground" : "bg-secondary text-muted-foreground",
                              )}
                            >
                              {expiry}
                            </span>
                          ) : null}
                          {amountLabel(t, item) ? (
                            <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                              {amountLabel(t, item)}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 rounded-xl bg-secondary/50 px-3 py-4 text-sm text-muted-foreground">
                  {t("fridge.empty")}
                </p>
              )}
            </section>
          );
        })}
      </div>

      <section aria-labelledby="cook-with" className="space-y-4">
        <div>
          <h2 id="cook-with" className="font-display text-2xl">
            {t("fridge.cookWith.title")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("fridge.cookWith.body")}</p>
        </div>

        {matches.length ? (
          <ul className="grid gap-4 md:grid-cols-3">
            {matches.map(({ recipe, have, missing, ratio }) => (
              <li key={recipe.id} className="paper-card overflow-hidden">
                <div className="flex items-center gap-3 border-b border-border/70 p-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                    <FoodArt variant={recipe.cover} accent={recipe.accent} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-[15px]">{recipe.title}</h3>
                    <p className="text-[11px] text-muted-foreground">
                      {t("fridge.have", { have: have.length, total: recipe.ingredients.length })}
                    </p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-sage-foreground/70"
                      style={{ width: `${Math.round(ratio * 100)}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {missing.length ? t("fridge.missing", { list: missing.join(", ") }) : t("fridge.allThere")}
                  </p>
                  <Link
                    href={`${languagePath(lang, "/recipe")}?id=${recipe.id}`}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    {t("fridge.openRecipe")}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="paper-dashed px-5 py-8 text-center text-sm text-muted-foreground">{t("fridge.noMatch")}</p>
        )}
      </section>
    </div>
  );
}
