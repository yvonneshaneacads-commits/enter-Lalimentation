import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { SiteLayout } from "@/components/site-layout";
import { GoogleAnalytics } from "@/components/measurement/google-analytics";
import { GoogleAnalyticsHead } from "@/components/measurement/google-analytics-head";
import { EnterAnalytics } from "@/enter/analytics";
import { EnterPreviewInstrumentation } from "@/enter/preview-instrumentation";
import { fallbackLng, getLanguageDirection } from "@/i18n/util";
import { fontVariables } from "@/lib/fonts";
import { resolveContext } from "@/seo/config";
import { renderPolicyAllowsSeo } from "../../../enter/lib/render-policy-values.mjs";
import { defaultPageRobots } from "@/seo/site-indexable";

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: `${assetBase}/favicon.ico`, sizes: "any" },
      { url: `${assetBase}/favicon.svg`, type: "image/svg+xml" },
    ],
    apple: `${assetBase}/apple-touch-icon.png`,
  },
  robots: defaultPageRobots(resolveContext()),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const lang = fallbackLng;
  const ctx = resolveContext();
  // The artifact checker must recognize a public homepage even if it is the
  // site's only page and its author omitted generateMetadata.
  const publicRoot = ctx.defaultLocaleAtRoot && ctx.config.indexing === "index" && renderPolicyAllowsSeo(ctx.renderPolicy, "/");
  return (
    <html lang={lang} dir={getLanguageDirection(lang)} data-enter-public-root={publicRoot ? "true" : undefined}>
      <head>
        <EnterPreviewInstrumentation lang={lang} />
        <GoogleAnalyticsHead />
      </head>
      <body className={`flex min-h-screen flex-col ${fontVariables}`}>
        <SiteLayout lang={lang}>{children}</SiteLayout>
        <EnterAnalytics />
        <GoogleAnalytics lang={lang} />
      </body>
    </html>
  );
}
