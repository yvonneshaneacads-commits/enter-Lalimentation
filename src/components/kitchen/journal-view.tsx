"use client";

import { ArrowUpRight, BookOpen, Link2, Loader2, NotebookPen, Plus, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useKitchen } from "@/components/kitchen/kitchen-provider";
import { RecipeComposer } from "@/components/kitchen/recipe-composer";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { languagePath } from "@/i18n/util";
import { addDays, formatDayNumber, formatLongDate, formatWeekday, todayISO } from "@/lib/kitchen/helpers";
import type { JournalEntry } from "@/lib/kitchen/types";
import { cn } from "@/lib/utils";

const kindMeta = {
  note: { Icon: NotebookPen, className: "bg-butter/70 text-butter-foreground" },
  link: { Icon: Link2, className: "bg-sage/70 text-sage-foreground" },
  cooked: { Icon: UtensilsCrossed, className: "bg-blush/80 text-blush-foreground" },
} as const;

export function JournalView({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const today = todayISO();
  const [selected, setSelected] = useState(today);
  const days = useMemo(() => Array.from({ length: 10 }, (_, index) => addDays(today, index - 9)), [today]);
  const dated = useMemo(
    () => days.map((date) => ({ date, count: kitchen.journal.filter((entry) => entry.date === date).length })),
    [days, kitchen.journal],
  );
  const shown = kitchen.journal.filter((entry) => entry.date === selected);
  const recipeById = useMemo(() => new Map(kitchen.recipes.map((recipe) => [recipe.id, recipe])), [kitchen.recipes]);

  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<JournalEntry["kind"]>("note");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [recipeId, setRecipeId] = useState("none");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    if (!title.trim()) {
      setError(t("journal.form.titleRequired"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await kitchen.addJournalEntry({
        date: selected,
        kind,
        title: title.trim(),
        body: body.trim() || undefined,
        url: kind === "link" ? url.trim() || undefined : undefined,
        platform: kind === "link" && url ? platformOf(url) : undefined,
        recipeId: kind === "cooked" && recipeId !== "none" ? recipeId : undefined,
      });
      toast.success(t("journal.form.saved"));
      setOpen(false);
      setTitle("");
      setBody("");
      setUrl("");
      setRecipeId("none");
      setKind("note");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("journal.form.error"));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await kitchen.deleteJournalEntry(id);
      toast.success(t("journal.deleted"));
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("journal.form.error"));
    }
  };

  return (
    <div className="space-y-7">
      <section aria-labelledby="day-strip" className="paper-card p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="day-strip" className="font-display text-lg">
            {formatLongDate(lang, selected)}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              type="date"
              value={selected}
              onChange={(event) => event.target.value && setSelected(event.target.value)}
              aria-label={t("journal.dayLabel")}
              className="h-9 w-auto rounded-full bg-background text-[12px]"
            />
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full px-4">
                  <Plus className="mr-1 h-4 w-4" aria-hidden="true" />
                  {t("journal.add")}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[1.5rem] border-border bg-card sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">{t("journal.form.title")}</DialogTitle>
                  <DialogDescription>{formatLongDate(lang, selected)}</DialogDescription>
                </DialogHeader>

                <form
                  className="space-y-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    void save();
                  }}
                >
                  <div className="grid grid-cols-3 gap-1.5 rounded-full bg-muted p-1">
                    {(["note", "link", "cooked"] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setKind(option)}
                        aria-pressed={kind === option}
                        className={cn(
                          "rounded-full px-2 py-2 text-[12px] font-semibold transition-colors",
                          kind === option ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {t(`journal.kind.${option}`)}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="journal-title">{t("journal.form.entryTitle")}</Label>
                    <Input
                      id="journal-title"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder={t("journal.form.entryTitlePlaceholder")}
                      className="h-11 rounded-xl bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="journal-body">{t("journal.form.body")}</Label>
                    <Textarea
                      id="journal-body"
                      rows={3}
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      placeholder={t("journal.form.bodyPlaceholder")}
                      className="rounded-xl bg-background"
                    />
                  </div>

                  {kind === "link" ? (
                    <div className="space-y-2">
                      <Label htmlFor="journal-url">{t("journal.form.url")}</Label>
                      <Input
                        id="journal-url"
                        type="url"
                        inputMode="url"
                        value={url}
                        onChange={(event) => setUrl(event.target.value)}
                        placeholder={t("journal.form.urlPlaceholder")}
                        className="h-11 rounded-xl bg-background"
                      />
                    </div>
                  ) : null}

                  {kind === "cooked" ? (
                    <div className="space-y-2">
                      <Label htmlFor="journal-recipe">{t("journal.form.recipe")}</Label>
                      <Select value={recipeId} onValueChange={setRecipeId}>
                        <SelectTrigger id="journal-recipe" className="h-11 rounded-xl bg-background">
                          <SelectValue placeholder={t("journal.form.recipeNone")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">{t("journal.form.recipeNone")}</SelectItem>
                          {kitchen.recipes.map((recipe) => (
                            <SelectItem key={recipe.id} value={recipe.id}>
                              {recipe.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : null}

                  {error ? (
                    <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
                      {error}
                    </p>
                  ) : null}

                  <div className="flex flex-col-reverse gap-2 border-t border-border/70 pt-4 sm:flex-row sm:justify-end">
                    <DialogClose asChild>
                      <Button type="button" variant="ghost" className="rounded-full">
                        {t("journal.form.cancel")}
                      </Button>
                    </DialogClose>
                    <Button type="submit" disabled={busy} className="rounded-full px-6">
                      {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                      {busy ? t("journal.form.saving") : t("journal.form.save")}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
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
                  <span className="text-[10px] font-bold uppercase tracking-wide">{formatWeekday(lang, date).slice(0, 2)}</span>
                  <span className="font-display text-base leading-none">{formatDayNumber(date)}</span>
                  <span
                    className={cn("mt-0.5 h-1 w-1 rounded-full", count ? (active ? "bg-primary-foreground" : "bg-primary") : "bg-transparent")}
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
                      {entry.body ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.body}</p> : null}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {entry.url ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            {t("journal.opensOn", { platform: t(`platform.${entry.platform ?? "web"}`) })}
                          </a>
                        ) : null}
                        {entry.kind === "link" && entry.url ? (
                          <RecipeComposer
                            variant="outline"
                            initialLink={entry.url}
                            label={t("journal.importLink")}
                          />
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
                        <button
                          type="button"
                          onClick={() => void remove(entry.id)}
                          className="text-[11px] font-semibold text-muted-foreground underline underline-offset-2 hover:text-destructive"
                        >
                          {t("journal.delete")}
                        </button>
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
            <p className="mt-1 text-sm text-muted-foreground">{t("journal.form.emptyHint")}</p>
          </div>
        )}
      </section>
    </div>
  );
}

function platformOf(url: string): string {
  const lowered = url.toLowerCase();
  if (lowered.includes("youtube.com") || lowered.includes("youtu.be")) return "youtube";
  if (lowered.includes("pinterest.")) return "pinterest";
  if (lowered.includes("instagram.")) return "instagram";
  return "web";
}
