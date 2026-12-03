"use client";

import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { LogoMark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { languagePath } from "@/i18n/util";
import { useSession } from "@/lib/cloud/use-session";
import { media } from "@/lib/media";

export function SignInScreen({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();
  const session = useSession();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (session) router.replace(languagePath(lang, "/recipes"));
  }, [lang, router, session]);

  const submit = async () => {
    setError(null);
    if (mode === "signup" && !name.trim()) {
      setError(t("auth.nameMissing"));
      return;
    }
    if (password.length < 6) {
      setError(t("auth.errorShort"));
      return;
    }
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (signInError) {
          setError(signInError.message.toLowerCase().includes("invalid") ? t("auth.errorInvalid") : signInError.message);
          return;
        }
      } else {
        const { error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/`,
          },
        });
        if (signUpError) {
          setError(
            signUpError.message.toLowerCase().includes("already")
              ? t("auth.errorExists")
              : signUpError.message,
          );
          return;
        }
      }
      queryClient.clear();
      router.replace(languagePath(lang, "/recipes"));
    } catch {
      setError(t("auth.errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-12">
      <div className="grid overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-lift lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden min-h-[520px] lg:block">
          <img
            src={media.hero.src}
            width={media.hero.width}
            height={media.hero.height}
            alt={t("landing.photoCaption")}
            crossOrigin="anonymous"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B2A21]/70 via-[#3B2A21]/10 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-8 text-[#FBF2E6]">
            <p className="font-display text-2xl leading-snug">{t("auth.quote")}</p>
            <p className="mt-2 text-sm text-[#FBF2E6]/80">{t("auth.quoteBy")}</p>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <Link
            href={languagePath(lang, "/")}
            className="inline-flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoMark className="h-10 w-10" />
            <span className="font-display text-xl font-semibold">L&apos;alimentation</span>
          </Link>

          <h1 className="mt-6 text-[1.9rem] leading-tight md:text-[2.2rem]">
            {mode === "signin" ? t("auth.title") : t("auth.signUpTitle")}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{t("auth.subtitle")}</p>

          <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-full bg-muted p-1">
            {(["signin", "signup"] as const).map((option) => (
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
                {option === "signin" ? t("auth.signInTab") : t("auth.signUpTab")}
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
            {mode === "signup" ? (
              <div className="space-y-2">
                <Label htmlFor="auth-name">{t("auth.name")}</Label>
                <Input
                  id="auth-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t("auth.namePlaceholder")}
                  autoComplete="name"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
            ) : null}

            <div className="space-y-2">
              <Label htmlFor="auth-email">{t("auth.email")}</Label>
              <Input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="vous@exemple.fr"
                autoComplete="email"
                required
                className="h-11 rounded-xl bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="auth-password">{t("auth.password")}</Label>
              <Input
                id="auth-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                required
                minLength={6}
                className="h-11 rounded-xl bg-background"
              />
            </div>

            {error ? (
              <p role="alert" className="rounded-xl bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
                {error}
              </p>
            ) : null}

            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
              {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {mode === "signin" ? t("auth.signIn") : t("auth.signUp")}
            </Button>
          </form>

          <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">{t("auth.footnote")}</p>

          <Link
            href={languagePath(lang, "/")}
            className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t("auth.back")}
          </Link>
        </div>
      </div>
    </div>
  );
}
