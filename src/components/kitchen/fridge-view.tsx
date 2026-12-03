"use client";

import { ArrowUpRight, Leaf, Loader2, Package, Plus, Snowflake, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useKitchen } from "@/components/kitchen/kitchen-provider";
import { RecipeCover } from "@/components/kitchen/recipe-cover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { languagePath } from "@/i18n/util";
import { daysUntil, expiringSoon, formatAmount, formatShortDate, rankByFridge } from "@/lib/kitchen/helpers";
import type { FridgeCategory } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const categoryMeta: Array<{ key: FridgeCategory; Icon: typeof Leaf; card: string; badge: string }> = [
  {
    key: "fridge",
    Icon: Leaf,
    card: "bg-secondary/45 border-secondary-foreground/10",
    badge: "bg-secondary text-secondary-foreground",
  },
  {
    key: "freezer",
    Icon: Snowflake,
    card: "bg-butter/35 border-butter-foreground/10",
    badge: "bg-butter text-butter-foreground",
  },
  {
    key: "pantry",
    Icon: Package,
    card: "bg-blush/35 border-blush-foreground/10",
    badge: "bg-blush text-blush-foreground",
  },
];

const UNIT_CHOICES = ["", "g", "kg", "ml", "l", "cloves", "sprigs", "head", "bottle"];

function expiryFor(item: { expiresOn?: string }, t: (key: string, options?: Record<string, unknown>) => string, lang: string) {
  if (!item.expiresOn) return null;
  const days = daysUntil(item.expiresOn);
  if (days < 0) return t("fridge.useBy", { date: formatShortDate(lang, item.expiresOn) });
  if (days === 0) return t("fridge.expiresToday");
  if (days === 1) return t("fridge.expiresTomorrow");
  return t("fridge.expiresIn", { count: days });
}

export function FridgeView({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState("");
  const [expiresOn, setExpiresOn] = useState("");
  const [category, setCategory] = useState<FridgeCategory>("fridge");
  const [busy, setBusy] = useState(false);
  const soon = expiringSoon(kitchen.fridge);
  const matches = rankByFridge(kitchen.recipes, kitchen.fridge).slice(0, 3);

  const submit = async () => {
    if (!name.trim()) return;
    setBusy(true);
    try {
      const parsedAmount = Number.parseFloat(amount.replace(",", "."));
      await kitchen.addFridgeItem({
        name: name.trim(),
        amount: Number.isFinite(parsedAmount) ? parsedAmount : undefined,
        unit: unit || undefined,
        category,
        expiresOn: expiresOn || undefined,
      });
      toast.success(t("fridge.form.added"));
      setName("");
      setAmount("");
      setUnit("");
      setExpiresOn("");
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("fridge.form.error"));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await kitchen.deleteFridgeItem(id);
      toast.success(t("fridge.removed"));
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("fridge.form.error"));
    }
  };

  return (
    <div className="space-y-7">
      <section aria-labelledby="fridge-add" className="paper-card p-5 md:p-6">
        <h2 id="fridge-add" className="font-display text-xl">
          {t("fridge.addTitle")}
        </h2>
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          <div className="flex flex-col gap-2 md:flex-row">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("fridge.addPlaceholder")}
              aria-label={t("fridge.addPlaceholder")}
              className="h-11 flex-1 rounded-full bg-background"
              required
            />
            <Input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder={t("fridge.form.amount")}
              aria-label={t("fridge.form.amount")}
              inputMode="decimal"
              className="h-11 w-full rounded-full bg-background md:w-24"
            />
            <select
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
              aria-label={t("fridge.form.unit")}
              className="h-11 w-full rounded-full border border-input bg-background px-3 text-sm md:w-32"
            >
              {UNIT_CHOICES.map((choice) => (
                <option key={choice || "none"} value={choice}>
                  {choice ? t(`unit.${choice}`) : t("fridge.form.noUnit")}
                </option>
              ))}
            </select>
            <Input
              type="date"
              value={expiresOn}
              onChange={(event) => setExpiresOn(event.target.value)}
              aria-label={t("fridge.form.expiry")}
              className="h-11 w-full rounded-full bg-background md:w-40"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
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
            <Button type="submit" disabled={busy} className="ml-auto h-10 rounded-full px-5">
              {busy ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="mr-1 h-4 w-4" aria-hidden="true" />
              )}
              {t("fridge.add")}
            </Button>
          </div>
        </form>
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
                <span className="text-xs opacity-80">{expiryFor(item, t, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="grid gap-5 md:grid-cols-3">
        {categoryMeta.map(({ key, Icon, card, badge }) => {
          const items = kitchen.fridge.filter((item) => item.category === key);
          return (
            <section key={key} aria-labelledby={`category-${key}`} className={`rounded-[1.85rem] border p-4 shadow-paper md:p-5 ${card}`}>
              <div className="flex items-center justify-between gap-2">
                <h2 id={`category-${key}`} className="flex items-center gap-2 font-display text-lg">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${badge}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {t(`fridge.category.${key}`)}
                </h2>
                <span className="text-xs text-muted-foreground">{t("fridge.items", { count: items.length })}</span>
              </div>
              {items.length ? (
                <ul className="mt-3 divide-y divide-border/70">
                  {items.map((item) => {
                    const expiry = expiryFor(item, t, lang);
                    const urgent = item.expiresOn ? daysUntil(item.expiresOn) <= 2 : false;
                    return (
                      <li key={item.id} className="flex items-center justify-between gap-2 py-2">
                        <span className="min-w-0 flex-1 text-sm first-letter:uppercase">{item.name}</span>
                        <span className="flex shrink-0 items-center gap-2 text-right">
                          {expiry ? (
                            <span
                              className={cn(
                                "hidden rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline",
                                urgent ? "bg-blush text-blush-foreground" : "bg-secondary text-muted-foreground",
                              )}
                            >
                              {expiry}
                            </span>
                          ) : null}
                          {item.amount !== undefined ? (
                            <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                              {formatAmount(item.amount)}
                              {item.unit ? ` ${t(`unit.${item.unit}`)}` : ""}
                            </span>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => void remove(item.id)}
                            aria-label={t("fridge.remove", { name: item.name })}
                            className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 rounded-xl bg-secondary/50 px-3 py-4 text-sm text-muted-foreground">{t("fridge.empty")}</p>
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
                    <RecipeCover recipe={recipe} />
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
                    <div className="h-full rounded-full bg-sage-foreground/70" style={{ width: `${Math.round(ratio * 100)}%` }} />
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
