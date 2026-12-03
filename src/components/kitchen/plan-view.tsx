"use client";

import { Check, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { PreviewAction } from "@/components/kitchen/preview-action";
import {
  buildShoppingList,
  formatAmount,
  formatDayNumber,
  formatShortDate,
  formatWeekday,
  getWeekDays,
  todayISO,
} from "@/lib/kitchen/helpers";
import { languagePath } from "@/i18n/util";
import type { FridgeItem, MealSlot, PlanEntry, Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const slots: MealSlot[] = ["breakfast", "lunch", "dinner", "snack"];

export function PlanView({
  lang,
  recipes,
  plan,
  fridge,
}: {
  lang: string;
  recipes: Recipe[];
  plan: PlanEntry[];
  fridge: FridgeItem[];
}) {
  const { t } = useTranslation();
  const today = todayISO();
  const week = getWeekDays(today);
  const byId = useMemo(() => new Map(recipes.map((recipe) => [recipe.id, recipe])), [recipes]);
  const shopping = useMemo(() => buildShoppingList(plan, recipes, fridge), [plan, recipes, fridge]);
  const [bought, setBought] = useState<Set<string>>(new Set());

  const need = shopping.filter((item) => !item.inFridge);
  const have = shopping.filter((item) => item.inFridge);
  const weekEntries = plan.filter((entry) => week.includes(entry.date));

  return (
    <div className="space-y-8">
      <section aria-labelledby="week-grid" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="week-grid" className="font-display text-2xl">
              {t("plan.weekOf", { date: formatShortDate(lang, week[0]) })}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("plan.editNote")}</p>
          </div>
          <PreviewAction label={t("plan.edit")} note={t("plan.editNote")} variant="outline" />
        </div>

        <div className="-mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
          <div className="grid min-w-[920px] grid-cols-7 gap-2.5">
            {week.map((date) => {
              const isToday = date === today;
              const entries = weekEntries.filter((entry) => entry.date === date);
              return (
                <div
                  key={date}
                  className={cn(
                    "flex min-h-[320px] flex-col rounded-2xl border p-2.5",
                    isToday ? "border-primary/40 bg-blush/40" : "border-border/70 bg-card/70",
                  )}
                >
                  <div className="mb-2 flex items-center justify-between gap-1 px-1">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {formatWeekday(lang, date)}
                    </span>
                    <span className={cn("font-display text-lg", isToday && "text-primary")}>
                      {formatDayNumber(date)}
                    </span>
                  </div>
                  {isToday ? (
                    <span className="mb-2 rounded-full bg-primary px-2 py-0.5 text-center text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                      {t("plan.today")}
                    </span>
                  ) : null}
                  <ul className="flex flex-1 flex-col gap-2">
                    {slots.map((slot) => {
                      const entry = entries.find((item) => item.slot === slot);
                      const recipe = entry ? byId.get(entry.recipeId) : undefined;
                      return (
                        <li key={slot}>
                          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground/80">
                            {t(`plan.slot.${slot}`)}
                          </p>
                          {entry && recipe ? (
                            <Link
                              href={`${languagePath(lang, "/recipe")}?id=${recipe.id}`}
                              className="mt-1 block rounded-lg bg-card px-2 py-1.5 text-[12px] font-semibold leading-tight shadow-[0_1px_0_hsl(var(--border))] transition-colors hover:bg-secondary"
                            >
                              {recipe.title}
                            </Link>
                          ) : (
                            <p className="mt-1 rounded-lg border border-dashed border-border px-2 py-1.5 text-[11px] text-muted-foreground/70">
                              {t("plan.emptySlot")}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="shopping" className="paper-card p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="shopping" className="flex items-center gap-2 font-display text-2xl">
              <ShoppingBasket className="h-5 w-5 text-primary" aria-hidden="true" />
              {t("plan.shopping.title")}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("plan.shopping.subtitle")}</p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {t("plan.shopping.count", { count: shopping.length })}
          </span>
        </div>

        {shopping.length ? (
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {[
              { key: "need", label: t("plan.shopping.need"), items: need },
              { key: "have", label: t("plan.shopping.have"), items: have },
            ].map((group) => (
              <div key={group.key}>
                <h3 className="small-caps">{group.label}</h3>
                {group.items.length ? (
                  <ul className="mt-2 divide-y divide-border/60">
                    {group.items.map((item) => {
                      const checked = bought.has(item.key);
                      return (
                        <li key={item.key}>
                          <label className="flex cursor-pointer items-center gap-3 py-2">
                            <span
                              className={cn(
                                "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                                checked
                                  ? "border-sage-foreground/40 bg-sage text-sage-foreground"
                                  : "border-input bg-background",
                              )}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setBought((current) => {
                                    const next = new Set(current);
                                    if (next.has(item.key)) next.delete(item.key);
                                    else next.add(item.key);
                                    return next;
                                  })
                                }
                                className="sr-only"
                              />
                              <Check className={cn("h-3.5 w-3.5", !checked && "opacity-0")} aria-hidden="true" />
                            </span>
                            <span className={cn("flex-1 text-sm first-letter:uppercase", checked && "text-muted-foreground line-through")}>
                              {item.name}
                            </span>
                            <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                              {item.amount ? formatAmount(item.amount) : ""}
                              {item.unit ? ` ${t(`unit.${item.unit}`)}` : ""}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">{t("plan.shopping.empty")}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-xl bg-secondary/50 px-4 py-6 text-center text-sm text-muted-foreground">
            {t("plan.shopping.empty")}
          </p>
        )}
      </section>
    </div>
  );
}
