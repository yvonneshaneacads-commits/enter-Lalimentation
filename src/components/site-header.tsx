import Link from "next/link";

import { LogoWordmark } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SiteNav } from "@/components/site-nav";
import { getT } from "@/i18n/server";
import { languagePath, supportedLngs } from "@/i18n/util";

type SiteHeaderProps = {
  lang: string;
};

export async function SiteHeader({ lang }: SiteHeaderProps) {
  const t = await getT(lang);
  const home = languagePath(lang, "/");
  const labels = {
    recipes: t("nav.recipes"),
    fridge: t("nav.fridge"),
    plan: t("nav.plan"),
    journal: t("nav.journal"),
    kitchen: t("nav.kitchen"),
    label: t("nav.label"),
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:shadow-lift focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {t("nav.skip")}
      </a>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 md:h-[72px] md:px-6">
          <Link
            href={home}
            aria-label={t("common.appName")}
            className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoWordmark />
          </Link>

          <SiteNav lang={lang} labels={labels} className="hidden md:block" />

          <div className="flex items-center gap-2">
            <Link
              href={languagePath(lang, "/kitchen")}
              className="hidden items-center gap-2 rounded-full border border-sage bg-sage/60 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-sage-foreground transition-colors hover:bg-sage lg:inline-flex"
            >
              <span className="flex -space-x-1.5" aria-hidden="true">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-card text-[10px] font-bold text-primary ring-1 ring-background">
                  M
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground ring-1 ring-background">
                  Y
                </span>
              </span>
              {t("kitchen.label")}
            </Link>
            <Link
              href={languagePath(lang, "/signin")}
              className="hidden rounded-full px-3 py-1.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-secondary sm:inline-block"
            >
              {t("nav.signin")}
            </Link>
            {supportedLngs.length > 1 ? (
              <LanguageSwitcher className="[&>summary]:min-w-0 [&>summary]:rounded-full [&>summary]:border-border [&>summary]:bg-card/70 [&>summary]:px-3 [&>summary]:py-1.5" />
            ) : null}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-2 pb-2 md:hidden">
          <SiteNav lang={lang} labels={labels} variant="mobile" />
        </div>
      </header>
    </>
  );
}
