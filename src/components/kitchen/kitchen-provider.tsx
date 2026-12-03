"use client";

import { Loader2, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { LogoMark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/lib/cloud/use-session";
import { languagePath } from "@/i18n/util";
import {
  addFridgeItem,
  addJournalEntry,
  assignPlanEntry,
  createKitchen,
  createRecipe,
  deleteFridgeItem,
  deleteJournalEntry,
  deleteRecipe,
  importFromLink,
  joinKitchen,
  loadKitchen,
  logCooked,
  regenerateInviteCode,
  removePlanEntry,
  updateRecipe,
  type FridgeItemRow,
  type KitchenData,
  type KitchenMember,
} from "@/lib/cloud/kitchen";
import type {
  FridgeInput,
  ImportResult,
  JournalInput,
  MealSlot,
  Recipe,
  RecipeInput,
} from "@/lib/kitchen/types";

type KitchenContextValue = {
  lang: string;
  userId: string;
  displayName: string;
  household: NonNullable<KitchenData["household"]>;
  members: KitchenMember[];
  recipes: Recipe[];
  fridge: FridgeItemRow[];
  plan: KitchenData["plan"];
  journal: KitchenData["journal"];
  createRecipe: (input: RecipeInput, photo?: File | null) => Promise<void>;
  updateRecipe: (id: string, input: RecipeInput, photo?: File | null) => Promise<void>;
  deleteRecipe: (id: string) => Promise<void>;
  addFridgeItem: (input: FridgeInput) => Promise<void>;
  deleteFridgeItem: (id: string) => Promise<void>;
  assignPlan: (input: { date: string; slot: MealSlot; recipeId: string; servings?: number }) => Promise<void>;
  removePlan: (id: string) => Promise<void>;
  addJournalEntry: (input: JournalInput) => Promise<void>;
  deleteJournalEntry: (id: string) => Promise<void>;
  logCooked: (recipe: Recipe) => Promise<void>;
  importFromLink: (url: string, text: string) => Promise<ImportResult>;
  regenerateInviteCode: () => Promise<string>;
  signOut: () => Promise<void>;
};

const KitchenContext = createContext<KitchenContextValue | null>(null);

export function useKitchen(): KitchenContextValue {
  const value = useContext(KitchenContext);
  if (!value) throw new Error("useKitchen must be used inside KitchenGate");
  return value;
}


function KitchenBar({ lang, data, displayName }: { lang: string; data: KitchenData; displayName: string }) {
  const { t } = useTranslation();
  const household = data.household;
  if (!household) return null;

  return (
    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/70 bg-card px-3 py-2 text-[12px] text-muted-foreground shadow-sticker">
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <Users className="h-3.5 w-3.5 text-sage-foreground" aria-hidden="true" />
        <span className="font-semibold text-foreground">{household.name}</span>
        <span aria-hidden="true">·</span>
        <span>{data.members.map((member) => (member.isYou ? displayName : member.name)).join(" + ")}</span>
      </span>
      <Link
        href={languagePath(lang, "/kitchen")}
        className="rounded-full bg-secondary px-2.5 py-0.5 font-bold text-secondary-foreground transition-colors hover:bg-accent"
      >
        {t("kitchen.inviteShort", { code: household.inviteCode })}
      </Link>
    </div>
  );
}

function GateMessage({ text }: { text: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <LogoMark className="h-14 w-14" />
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        {text}
      </p>
    </div>
  );
}

function Onboarding({ lang, defaultName }: { lang: string; defaultName: string }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"create" | "join">("create");
  const [name, setName] = useState(defaultName);
  const [kitchenName, setKitchenName] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    const memberName = name.trim();
    if (!memberName) {
      setError(t("onboarding.nameMissing"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      if (mode === "create") {
        await createKitchen(kitchenName.trim() || t("onboarding.defaultKitchen"), memberName);
      } else {
        if (!code.trim()) {
          setError(t("onboarding.codeMissing"));
          setBusy(false);
          return;
        }
        await joinKitchen(code.trim(), memberName);
      }
      await queryClient.invalidateQueries({ queryKey: ["kitchen"] });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("onboarding.errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-12 md:py-16">
      <div className="paper-card p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/70 text-sage-foreground">
            <Users className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-2xl leading-tight">{t("onboarding.title")}</h1>
            <p className="mt-0.5 text-[13px] text-muted-foreground">{t("onboarding.subtitle")}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-full bg-muted p-1">
          {(["create", "join"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setMode(option);
                setError(null);
              }}
              aria-pressed={mode === option}
              className={`rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                mode === option ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option === "create" ? t("onboarding.newKitchen") : t("onboarding.haveCode")}
            </button>
          ))}
        </div>

        <form
          className="mt-5 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="onboarding-name">{t("onboarding.yourName")}</Label>
            <Input
              id="onboarding-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("auth.namePlaceholder")}
              autoComplete="nickname"
              className="h-11 rounded-xl bg-background"
            />
          </div>

          {mode === "create" ? (
            <div className="space-y-2">
              <Label htmlFor="onboarding-kitchen">{t("onboarding.kitchenName")}</Label>
              <Input
                id="onboarding-kitchen"
                value={kitchenName}
                onChange={(event) => setKitchenName(event.target.value)}
                placeholder={t("onboarding.kitchenNamePlaceholder")}
                className="h-11 rounded-xl bg-background"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="onboarding-code">{t("onboarding.code")}</Label>
              <Input
                id="onboarding-code"
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder={t("onboarding.codePlaceholder")}
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={8}
                className="h-11 rounded-xl bg-background font-mono tracking-[0.2em] uppercase"
              />
            </div>
          )}

          {error ? (
            <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            {mode === "create" ? t("onboarding.create") : t("onboarding.join")}
          </Button>
        </form>

        <p className="mt-4 text-center text-[12px] text-muted-foreground">
          <Link href={languagePath(lang, "/")} className="underline underline-offset-2 hover:text-foreground">
            {t("auth.back")}
          </Link>
        </p>
      </div>
    </div>
  );
}

export function KitchenGate({ lang, children }: { lang: string; children: ReactNode }) {
  const { t } = useTranslation();
  const session = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  const kitchenQuery = useQuery({
    queryKey: ["kitchen", session?.user.id],
    queryFn: loadKitchen,
    enabled: Boolean(session?.user),
    retry: 1,
  });

  useEffect(() => {
    if (session === null) router.replace(languagePath(lang, "/signin"));
  }, [lang, router, session]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    queryClient.clear();
    router.replace(languagePath(lang, "/"));
  }, [lang, queryClient, router]);

  const value = useMemo<KitchenContextValue | null>(() => {
    const data = kitchenQuery.data;
    if (!session?.user || !data?.household) return null;
    const displayName =
      data.members.find((member) => member.isYou)?.name ??
      (session.user.user_metadata?.display_name as string | undefined) ??
      session.user.email?.split("@")[0] ??
      "Cook";

    const refresh = () => queryClient.invalidateQueries({ queryKey: ["kitchen"] });

    return {
      lang,
      userId: session.user.id,
      displayName,
      household: data.household,
      members: data.members,
      recipes: data.recipes,
      fridge: data.fridge,
      plan: data.plan,
      journal: data.journal,
      createRecipe: async (input, photo) => {
        await createRecipe(input, photo);
        await refresh();
      },
      updateRecipe: async (id, input, photo) => {
        await updateRecipe(id, input, photo);
        await refresh();
      },
      deleteRecipe: async (id) => {
        await deleteRecipe(id);
        await refresh();
      },
      addFridgeItem: async (input) => {
        await addFridgeItem(input);
        await refresh();
      },
      deleteFridgeItem: async (id) => {
        await deleteFridgeItem(id);
        await refresh();
      },
      assignPlan: async (input) => {
        await assignPlanEntry(input);
        await refresh();
      },
      removePlan: async (id) => {
        await removePlanEntry(id);
        await refresh();
      },
      addJournalEntry: async (input) => {
        await addJournalEntry(input);
        await refresh();
      },
      deleteJournalEntry: async (id) => {
        await deleteJournalEntry(id);
        await refresh();
      },
      logCooked: async (recipe) => {
        await logCooked(recipe.id, recipe.title);
        await refresh();
      },
      importFromLink,
      regenerateInviteCode: async () => {
        const code = await regenerateInviteCode(data.household!.id);
        await refresh();
        return code;
      },
      signOut,
    };
  }, [kitchenQuery.data, lang, queryClient, session?.user, signOut]);

  if (session === undefined) return <GateMessage text={t("gate.opening")} />;
  if (session === null) return <GateMessage text={t("gate.door")} />;
  if (kitchenQuery.isLoading) return <GateMessage text={t("gate.opening")} />;
  if (kitchenQuery.isError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 text-center">
        <LogoMark className="h-14 w-14" />
        <h1 className="font-display text-2xl">{t("gate.error")}</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          {kitchenQuery.error instanceof Error ? kitchenQuery.error.message : t("gate.errorBody")}
        </p>
        <Button variant="outline" className="rounded-full bg-card" onClick={() => void kitchenQuery.refetch()}>
          {t("gate.retry")}
        </Button>
      </div>
    );
  }
  if (!kitchenQuery.data?.household) {
    const fallbackName =
      (session.user.user_metadata?.display_name as string | undefined) ?? session.user.email?.split("@")[0] ?? "";
    return <Onboarding lang={lang} defaultName={fallbackName} />;
  }
  if (!value) return <GateMessage text={t("gate.opening")} />;

  return (
    <KitchenContext.Provider value={value}>
      <div className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-6">
        <KitchenBar lang={lang} data={kitchenQuery.data} displayName={value.displayName} />
      </div>
      {children}
    </KitchenContext.Provider>
  );
}
