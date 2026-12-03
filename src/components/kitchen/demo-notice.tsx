import { Info } from "lucide-react";

import { getT } from "@/i18n/server";

export async function DemoNotice({ lang, compact = false }: { lang: string; compact?: boolean }) {
  const t = await getT(lang);

  return (
    <div
      role="status"
      className={
        compact
          ? "flex items-start gap-2.5 rounded-2xl border border-butter bg-butter/50 px-3.5 py-2.5 text-[13px] text-butter-foreground"
          : "flex items-start gap-3 rounded-2xl border border-butter bg-butter/55 px-4 py-3 text-sm text-butter-foreground"
      }
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        <span className="font-semibold">{t("demo.title")}</span>
        {compact ? " — " : ". "}
        {t("demo.body")}
      </p>
    </div>
  );
}
