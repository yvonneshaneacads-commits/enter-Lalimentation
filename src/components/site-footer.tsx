import Link from "next/link";

import { LogoMark } from "@/components/brand/logo";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";

type SiteFooterProps = {
  lang: string;
};

export async function SiteFooter({ lang }: SiteFooterProps) {
  const t = await getT(lang);

  return (
    <footer className="mt-auto border-t border-border/70 bg-card/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-28 pt-10 md:flex-row md:items-end md:justify-between md:px-6 md:pb-10">
        <div className="max-w-sm">
          <Link
            href={languagePath(lang, "/")}
            className="inline-flex items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoMark className="h-9 w-9" />
            <span className="font-hand text-[1.6rem] leading-none">L&apos;alimentation</span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">{t("footer.tagline")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("footer.made")}</p>
        </div>
        <div className="flex flex-col gap-1 text-xs text-muted-foreground md:items-end">
          <p className="rounded-full bg-secondary px-3 py-1 font-semibold text-secondary-foreground">{t("footer.note")}</p>
          <p className="pt-2">{t("footer.rights", { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
}
