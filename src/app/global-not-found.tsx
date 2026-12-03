import type { Metadata } from "next";
import "./globals.css";
import { EnterPreviewInstrumentation } from "@/enter/preview-instrumentation";
import { getT } from "@/i18n/server";
import { fallbackLng, getLanguageDirection, languagePath } from "@/i18n/util";

// Exported as dist/404.html: Cloudflare Pages serves it with a real 404 for
// every unknown URL.
export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: true },
};

export default async function GlobalNotFound() {
  const t = await getT(fallbackLng);

  return (
    <html lang={fallbackLng} dir={getLanguageDirection(fallbackLng)}>
      <head>
        <EnterPreviewInstrumentation lang={fallbackLng} />
      </head>
      <body>
        <main className="flex min-h-screen items-center justify-center bg-background px-6">
          <div className="text-center">
            <h1 className="mb-3 font-display text-4xl">404</h1>
            <p className="mb-4 text-xl text-muted-foreground">{t("notFound.title")}</p>
            <p className="mb-6 text-sm text-muted-foreground">{t("notFound.body")}</p>
            <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${languagePath(fallbackLng, "/")}`} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              {t("notFound.actions.backHome")}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
