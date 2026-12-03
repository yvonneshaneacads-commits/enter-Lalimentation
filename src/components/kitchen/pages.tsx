import { Suspense } from "react";

import { FridgeView } from "@/components/kitchen/fridge-view";
import { JournalView } from "@/components/kitchen/journal-view";
import { KitchenPage } from "@/components/kitchen/kitchen-page";
import { PlanView } from "@/components/kitchen/plan-view";
import { RecipeBrowser } from "@/components/kitchen/recipe-browser";
import { RecipeDetail } from "@/components/kitchen/recipe-detail";
import { getT } from "@/i18n/server";
import { sampleFridge, sampleJournal, samplePlan, sampleRecipes } from "@/lib/kitchen/sample-data";
import { buildPageMetadata } from "@/seo/metadata";

type RouteId = "recipes" | "recipe" | "fridge" | "plan" | "journal";

export async function kitchenMetadata(routeId: RouteId, lang: string, file: string) {
  const t = await getT(lang);
  return buildPageMetadata({
    routeId,
    lang,
    defaults: { title: t(`seo.${routeId}.title`), description: t(`seo.${routeId}.description`) },
    file,
  });
}

export async function RecipesPage({ lang }: { lang: string }) {
  const t = await getT(lang);
  return (
    <KitchenPage lang={lang} title={t("recipes.title")} description={t("recipes.subtitle")}>
      <RecipeBrowser lang={lang} recipes={sampleRecipes(lang)} />
    </KitchenPage>
  );
}

export async function RecipePage({ lang }: { lang: string }) {
  const t = await getT(lang);
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-6xl px-4 py-20 text-muted-foreground md:px-6">{t("recipe.loading")}</div>
      }
    >
      <RecipeDetail lang={lang} recipes={sampleRecipes(lang)} />
    </Suspense>
  );
}

export async function FridgePage({ lang }: { lang: string }) {
  const t = await getT(lang);
  return (
    <KitchenPage lang={lang} title={t("fridge.title")} description={t("fridge.subtitle")}>
      <FridgeView lang={lang} recipes={sampleRecipes(lang)} fridge={sampleFridge(lang)} />
    </KitchenPage>
  );
}

export async function PlanPage({ lang }: { lang: string }) {
  const t = await getT(lang);
  return (
    <KitchenPage lang={lang} title={t("plan.title")} description={t("plan.subtitle")}>
      <PlanView lang={lang} recipes={sampleRecipes(lang)} plan={samplePlan()} fridge={sampleFridge(lang)} />
    </KitchenPage>
  );
}

export async function JournalPage({ lang }: { lang: string }) {
  const t = await getT(lang);
  return (
    <KitchenPage lang={lang} title={t("journal.title")} description={t("journal.subtitle")}>
      <JournalView lang={lang} entries={sampleJournal(lang)} recipes={sampleRecipes(lang)} />
    </KitchenPage>
  );
}
