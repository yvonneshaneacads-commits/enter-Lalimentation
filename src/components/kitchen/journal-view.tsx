"use client";

import { ArrowUpRight, BookOpen, Link2, NotebookPen, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { PreviewAction } from "@/components/kitchen/preview-action";
import { languagePath } from "@/i18n/util";
import { addDays, formatDayNumber, formatLongDate, formatWeekday, todayISO } from "@/lib/kitchen/helpers";
import type { JournalEntry, Recipe } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const kindMeta = {
  note: { Icon: NotebookPen, className: "bg-butter/70 text-butter-foreground" },
  link: { Icon: Link2, className: "bg-sage/70 text-sage-foreground" },
  cooked: { Icon: UtensilsCrossed, className: "bg-blush/80 text-blush-foreground" },
} as const;

export function JournalView({
  lang,
  entries,
  recipes,
}: {
  lang: string;
  entries: JournalEntry[];
  recipes: Recipe[];
}) {
  const { t } = useTranslation();
  const today = todayISO();
  const [selected, setSelected] = useState(today);
  const days = useMemo(() => Array.from({ length: 10 }, (_, index) => addDays(today, index - 9)), [today]);
  const dated = useMemo(
    () => days.map((date) => ({ date, count: entries.filter((entry) => entry.date === date).length })),
    [days, entries],
  );
  const shown = entries.filter((entry) => entry.date === selected);
  const recipeById = useMemo(() => new Map(recipes.map((recipe) => [recipe.id, recipe])), [recipes]);

  return (
    <div className="space-y-7">
      <section aria-labelledby="day-strip" className="paper-card p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="day-strip" className="sr-only">
            {t("journal.dayLabel")}
          </h2>
          <p className="font-display text-lg">{formatLongDate(lang, selected)}</p>
          <PreviewAction label={t("journal.add")} note={t("journal.addDemo")} variant="outline" />
        </div>
        <ul className="mt-4 grid grid-cols-10 gap-1.5" aria-label={t("journal.dayLabel")}>
          {dated.map(({ date, count }) => {
            const active = date === selected;
            return (
              <li key={date}>
                <button
                  type="button"
                  onClick={() => setSelected(date)}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full flex-col items-center gap-0.5 rounded-xl border px-1 py-2 transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground",
                  )}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wide">
                    {formatWeekday(lang, date).slice(0, 2)}
                  </span>
                  <span className="font-display text-base leading-none">{formatDayNumber(date)}</span>
                  <span
                    className={cn(
                      "mt-0.5 h-1 w-1 rounded-full",
                      count ? (active ? "bg-primary-foreground" : "bg-primary") : "bg-transparent",
                    )}
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t("journal.entries", { count })}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="journal-entries" className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="journal-entries" className="font-display text-2xl">
            {t("journal.title")}
          </h2>
          <span className="text-xs text-muted-foreground">{t("journal.entries", { count: shown.length })}</span>
        </div>

        {shown.length ? (
          <ul className="space-y-3">
            {shown.map((entry) => {
              const { Icon, className } = kindMeta[entry.kind];
              const recipe = entry.recipeId ? recipeById.get(entry.recipeId) : undefined;
              return (
                <li key={entry.id} className="paper-card p-4 md:p-5">
                  <div className="flex items-start gap-3">
                    <span className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full", className)}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-secondary-foreground">
                          {t(`journal.kind.${entry.kind}`)}
                        </span>
                        <span className="text-[11px] text-muted-foreground">{t("journal.by", { name: entry.author })}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg leading-snug">{entry.title}</h3>
                      {entry.body ? (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.body}</p>
                      ) : null}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {entry.url ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                          >
                            <ExternalIcon />
                            {t("journal.opensOn", { platform: t(`platform.${entry.platform ?? "web"}`) })}
                          </a>
                        ) : null}
                        {recipe ? (
                          <Link
                            href={`${languagePath(lang, "/recipe")}?id=${recipe.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            {t("journal.openRecipe")}
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="paper-dashed px-6 py-14 text-center">
            <p className="font-display text-lg">{t("journal.empty")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("journal.addDemo")}</p>
          </div>
        )}
      </section>
    </div>
  );
}

function ExternalIcon() {
  return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
}
