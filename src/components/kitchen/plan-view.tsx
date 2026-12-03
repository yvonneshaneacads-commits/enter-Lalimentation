"use client";

import { Check, ChevronLeft, ChevronRight, Loader2, Plus, Search, ShoppingBasket, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useKitchen } from "@/components/kitchen/kitchen-provider";
import { RecipeCover } from "@/components/kitchen/recipe-cover";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { languagePath } from "@/i18n/util";
import {
  addDays,
  buildShoppingList,
  formatAmount,
  formatDayNumber,
  formatShortDate,
  formatWeekday,
  getWeekDays,
  todayISO,
} from "@/lib/kitchen/helpers";
import type { MealSlot } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const slots: MealSlot[] = ["breakfast", "lunch", "dinner", "snack"];

export function PlanView({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const today = todayISO();
  const [weekOffset, setWeekOffset] = useState(0);
  const week = useMemo(() => getWeekDays(addDays(today, weekOffset * 7)), [today, weekOffset]);
  const byId = useMemo(() => new Map(kitchen.recipes.map((recipe) => [recipe.id, recipe])), [kitchen.recipes]);
  const weekEntries = kitchen.plan.filter((entry) => week.includes(entry.date));
  const shopping = buildShoppingList(weekEntries, kitchen.recipes, kitchen.fridge);
  const [bought, setBought] = useState<Set<string>>(new Set());
  const [picker, setPicker] = useState<{ date: string; slot: MealSlot } | null>(null);
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const need = shopping.filter((item) => !item.inFridge);
  const have = shopping.filter((item) => item.inFridge);
  const pickerRecipes = kitchen.recipes.filter((recipe) =>
    search.trim() ? recipe.title.toLowerCase().includes(search.trim().toLowerCase()) : true,
  );

  const assign = async (recipeId: string) => {
    if (!picker) return;
    setBusyId(recipeId);
    try {
      await kitchen.assignPlan({ date: picker.date, slot: picker.slot, recipeId });
      toast.success(t("plan.picker.assigned"));
      setPicker(null);
      setSearch("");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("plan.picker.error"));
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id: string) => {
    try {
      await kitchen.removePlan(id);
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("plan.picker.error"));
    }
  };

  return (
    <div className="space-y-8">
      <section aria-labelledby="week-grid" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="week-grid" className="font-display text-2xl">
              {t("plan.weekOf", { date: formatShortDate(lang, week[0]) })}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("plan.editHint")}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full border border-border bg-card px-1 py-1">
            <button
              type="button"
              onClick={() => setWeekOffset((value) => value - 1)}
              aria-label={t("plan.previousWeek")}
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset(0)}
              className="rounded-full px-3 py-1 text-[12px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {t("plan.thisWeek")}
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset((value) => value + 1)}
              aria-label={t("plan.nextWeek")}
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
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
                    "flex min-h-[340px] flex-col rounded-2xl border p-2.5",
                    isToday ? "border-primary/40 bg-blush/40" : "border-border/70 bg-card/70",
                  )}
                >
                  <div className="mb-2 flex items-center justify-between gap-1 px-1">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {formatWeekday(lang, date)}
                    </span>
                    <span className={cn("font-display text-lg", isToday && "text-primary")}>{formatDayNumber(date)}</span>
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
                            <span className="mt-1 flex items-start gap-1 rounded-lg bg-card px-2 py-1.5 shadow-[0_1px_0_hsl(var(--border))]">
                              <Link
                                href={`${languagePath(lang, "/recipe")}?id=${recipe.id}`}
                                className="min-w-0 flex-1 text-[12px] font-semibold leading-tight hover:underline"
                              >
                                {recipe.title}
                              </Link>
                              <button
                                type="button"
                                onClick={() => void remove(entry.id)}
                                aria-label={t("plan.picker.remove", { name: recipe.title })}
                                className="rounded-full p-0.5 text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setPicker({ date, slot });
                                setSearch("");
                              }}
                              className="mt-1 flex w-full items-center gap-1 rounded-lg border border-dashed border-border px-2 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                              {t("plan.emptySlot")}
                            </button>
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
                                checked ? "border-sage-foreground/40 bg-sage text-sage-foreground" : "border-input bg-background",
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

      <Dialog open={Boolean(picker)} onOpenChange={(open) => !open && setPicker(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto rounded-[1.5rem] border-border bg-card sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">{t("plan.picker.title")}</DialogTitle>
            <DialogDescription>
              {picker
                ? t("plan.picker.subtitle", {
                    meal: t(`plan.slot.${picker.slot}`),
                    date: formatShortDate(lang, picker.date),
                  })
                : null}
            </DialogDescription>
          </DialogHeader>

          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("plan.picker.search")}
              aria-label={t("plan.picker.search")}
              className="h-11 rounded-full bg-background pl-10"
            />
          </div>

          {pickerRecipes.length ? (
            <ul className="mt-3 space-y-1.5">
              {pickerRecipes.map((recipe) => (
                <li key={recipe.id}>
                  <button
                    type="button"
                    onClick={() => void assign(recipe.id)}
                    disabled={Boolean(busyId)}
                    className="flex w-full items-center gap-3 rounded-xl border border-border/70 bg-background p-2 text-left transition-colors hover:border-primary/40 hover:bg-secondary/40 disabled:opacity-60"
                  >
                    <span className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                      <RecipeCover recipe={recipe} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{recipe.title}</span>
                      <span className="block text-[11px] text-muted-foreground">
                        {t("recipes.card.minutes", { count: recipe.prepMinutes + recipe.cookMinutes })} ·{" "}
                        {t("recipes.card.servings", { count: recipe.servings })}
                      </span>
                    </span>
                    {busyId === recipe.id ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-hidden="true" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-xl bg-secondary/50 px-4 py-6 text-center text-sm text-muted-foreground">
              {t("plan.picker.empty")}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
