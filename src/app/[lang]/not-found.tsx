"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { fallbackLng, languagePath } from "@/i18n/util";

// Rendered when a page under /[lang] calls notFound().
export default function LocalizedNotFound() {
  const { t, i18n } = useTranslation();

  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="text-center">
        <h1 className="mb-3 font-display text-4xl">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t("notFound.title")}</p>
        <p className="mb-6 text-sm text-muted-foreground">{t("notFound.body")}</p>
        <Link href={languagePath(i18n.language ?? fallbackLng, "/")} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
          {t("notFound.actions.backHome")}
        </Link>
      </div>
    </section>
  );
}
