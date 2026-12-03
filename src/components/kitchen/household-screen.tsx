"use client";

import { Check, Copy, Loader2, LogOut, RefreshCw, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { useKitchen } from "@/components/kitchen/kitchen-provider";
import { Button } from "@/components/ui/button";

export function HouseholdScreen() {
  const { t } = useTranslation();
  const kitchen = useKitchen();
  const [code, setCode] = useState(kitchen.household.inviteCode);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      toast.error(t("kitchen.copyError"));
    }
  };

  const regenerate = async () => {
    setBusy(true);
    try {
      const next = await kitchen.regenerateInviteCode();
      setCode(next);
      toast.success(t("kitchen.regenerated"));
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : t("kitchen.inviteError"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-5 md:px-6 md:pt-8">
      <h1 className="text-[2rem] leading-[1.05] md:text-[2.75rem]">{t("kitchen.title")}</h1>
      <p className="mt-2 max-w-xl text-[15px] text-muted-foreground md:text-base">{t("kitchen.subtitle")}</p>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <section className="paper-card p-5 md:p-6">
          <h2 className="flex items-center gap-2 font-display text-xl">
            <Users className="h-4 w-4 text-sage-foreground" aria-hidden="true" />
            {t("kitchen.members")}
          </h2>
          <ul className="mt-4 space-y-2">
            {kitchen.members.map((member) => (
              <li
                key={member.userId}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background px-3 py-2.5"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold">{member.name}</span>
                </span>
                <span className="rounded-full bg-sage/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-sage-foreground">
                  {member.isYou ? t("kitchen.you") : t("kitchen.member")}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12px] text-muted-foreground">{t("kitchen.signedInAs", { name: kitchen.displayName })}</p>
        </section>

        <section className="paper-card p-5 md:p-6">
          <h2 className="font-display text-xl">{t("kitchen.inviteTitle")}</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{t("kitchen.inviteBody")}</p>
          <div className="mt-4 rounded-[1.5rem] border border-secondary-foreground/15 bg-secondary px-4 py-5 text-center">
            <p className="font-hand text-[1.4rem] leading-none text-primary">{t("kitchen.codeLabel")}</p>
            <p className="mt-1 font-mono text-[2.1rem] font-bold tracking-[0.2em] text-secondary-foreground">{code}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" onClick={() => void copy()} variant="outline" className="rounded-full bg-card">
              {copied ? <Check className="mr-1.5 h-4 w-4" aria-hidden="true" /> : <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />}
              {copied ? t("kitchen.copied") : t("kitchen.copy")}
            </Button>
            <Button type="button" onClick={() => void regenerate()} disabled={busy} variant="ghost" className="rounded-full">
              {busy ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="mr-1.5 h-4 w-4" aria-hidden="true" />
              )}
              {t("kitchen.regenerate")}
            </Button>
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">{t("kitchen.regenerateHint")}</p>
        </section>
      </div>

      <div className="mt-6">
        <Button
          type="button"
          variant="outline"
          className="rounded-full bg-card"
          disabled={signingOut}
          onClick={() => {
            setSigningOut(true);
            void kitchen.signOut();
          }}
        >
          {signingOut ? (
            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut className="mr-1.5 h-4 w-4" aria-hidden="true" />
          )}
          {t("kitchen.signOut")}
        </Button>
      </div>
    </div>
  );
}
