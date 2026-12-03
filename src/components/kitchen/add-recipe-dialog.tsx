"use client";

import { ImagePlus, Info, Link2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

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

export function AddRecipeDialog({ triggerLabel }: { triggerLabel: string }) {
  const { t } = useTranslation();
  const [attempted, setAttempted] = useState(false);
  const [tab, setTab] = useState("link");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-full px-5">
          <Sparkles className="mr-1 h-4 w-4" aria-hidden="true" />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-[1.5rem] border-border bg-card p-0 sm:max-w-2xl">
        <div className="border-b border-border/70 px-5 pb-4 pt-5 md:px-6">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl tracking-tight">{t("add.title")}</DialogTitle>
            <DialogDescription>{t("add.description")}</DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-butter bg-butter/55 px-3.5 py-2.5 text-[13px] text-butter-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{t("add.notConnected")}</p>
          </div>
        </div>

        <form
          className="px-5 py-5 md:px-6"
          onSubmit={(event) => {
            event.preventDefault();
            setAttempted(true);
          }}
        >
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="mb-5 h-auto w-full justify-start gap-1 rounded-full bg-muted p-1">
              <TabsTrigger value="link" className="rounded-full px-4 py-2 text-[13px]">
                <Link2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
                {t("add.tabLink")}
              </TabsTrigger>
              <TabsTrigger value="manual" className="rounded-full px-4 py-2 text-[13px]">
                {t("add.tabManual")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="link" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipe-link">{t("add.linkLabel")}</Label>
                <Input
                  id="recipe-link"
                  type="url"
                  inputMode="url"
                  placeholder={t("add.linkPlaceholder")}
                  className="h-11 rounded-xl bg-background"
                />
                <p className="text-xs text-muted-foreground">{t("add.linkHelp")}</p>
              </div>

              <div className="paper-dashed space-y-2 p-4">
                <p className="small-caps">{t("add.previewTitle")}</p>
                <ul className="space-y-1.5 text-sm text-ink-soft">
                  <li>{t("add.previewRecipe")}</li>
                  <li>{t("add.previewIngredients")}</li>
                  <li>{t("add.previewSteps")}</li>
                </ul>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipe-text">{t("add.pasteLabel")}</Label>
                <Textarea
                  id="recipe-text"
                  rows={4}
                  placeholder={t("add.pastePlaceholder")}
                  className="rounded-xl bg-background"
                />
              </div>
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="manual-title">{t("add.titleLabel")}</Label>
                  <Input id="manual-title" placeholder={t("add.titlePlaceholder")} className="h-11 rounded-xl bg-background" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="manual-description">{t("add.descriptionLabel")}</Label>
                  <Input
                    id="manual-description"
                    placeholder={t("add.descriptionPlaceholder")}
                    className="h-11 rounded-xl bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manual-servings">{t("add.servings")}</Label>
                  <Input id="manual-servings" type="number" min={1} defaultValue={4} className="rounded-xl bg-background" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="manual-prep">{t("add.prep")}</Label>
                    <Input id="manual-prep" type="number" min={0} defaultValue={15} className="rounded-xl bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-cook">{t("add.cook")}</Label>
                    <Input id="manual-cook" type="number" min={0} defaultValue={30} className="rounded-xl bg-background" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="manual-ingredients">{t("add.ingredients")}</Label>
                <Textarea id="manual-ingredients" rows={3} placeholder={t("add.ingredientsHint")} className="rounded-xl bg-background" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="manual-steps">{t("add.steps")}</Label>
                <Textarea id="manual-steps" rows={4} placeholder={t("add.stepsHint")} className="rounded-xl bg-background" />
              </div>

              <div className="space-y-2">
                <span className="text-sm font-semibold">{t("add.photo")}</span>
                <div className="flex flex-col items-start gap-2 rounded-xl border border-dashed border-border bg-secondary/40 p-4">
                  <ImagePlus className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  <p className="text-xs text-muted-foreground">{t("add.photoHint")}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <DialogClose asChild>
              <Button type="button" variant="ghost" className="rounded-full">
                {t("add.cancel")}
              </Button>
            </DialogClose>
            <Button type="submit" className="rounded-full px-6">
              {tab === "link" ? t("add.saveDraft") : t("add.save")}
            </Button>
          </div>

          {attempted ? (
            <p
              role="status"
              className="mt-3 rounded-xl bg-secondary px-3 py-2 text-[13px] text-secondary-foreground"
            >
              {t("add.notConnected")}
            </p>
          ) : null}
        </form>
      </DialogContent>
    </Dialog>
  );
}
