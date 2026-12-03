import { ArrowRight, BookOpen, CalendarDays, Check, Link2, NotebookPen, Refrigerator, Sparkles } from "lucide-react";
import Link from "next/link";

import { LogoMark } from "@/components/brand/logo";
import { FoodArt } from "@/components/kitchen/food-art";
import { JsonLd } from "@/components/seo/json-ld";
import { getT } from "@/i18n/server";
import { languagePath } from "@/i18n/util";
import { media } from "@/lib/media";
import { organizationJsonLd, websiteJsonLd } from "@/seo/jsonld";
import { buildPageMetadata } from "@/seo/metadata";

export async function homeMetadata(lang: string, file: string) {
  const t = await getT(lang);
  return buildPageMetadata({
    routeId: "home",
    lang,
    defaults: { title: t("seo.home.title"), description: t("seo.home.description") },
    file,
  });
}

export async function HomeContent({ lang }: { lang: string }) {
  const t = await getT(lang);
  const home = languagePath(lang, "/");

  const rooms = [
    { href: languagePath(lang, "/recipes"), title: t("landing.features.recipes.title"), body: t("landing.features.recipes.body"), Icon: BookOpen },
    { href: languagePath(lang, "/fridge"), title: t("landing.features.fridge.title"), body: t("landing.features.fridge.body"), Icon: Refrigerator },
    { href: languagePath(lang, "/plan"), title: t("landing.features.plan.title"), body: t("landing.features.plan.body"), Icon: CalendarDays },
    { href: languagePath(lang, "/journal"), title: t("landing.features.journal.title"), body: t("landing.features.journal.body"), Icon: NotebookPen },
  ];

  const steps = [
    { title: t("landing.import.step1.title"), body: t("landing.import.step1.body") },
    { title: t("landing.import.step2.title"), body: t("landing.import.step2.body") },
    { title: t("landing.import.step3.title"), body: t("landing.import.step3.body") },
  ];

  return (
    <>
      <JsonLd data={[websiteJsonLd(lang), organizationJsonLd(lang)]} />

      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sage bg-sage/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sage-foreground">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t("landing.eyebrow")}
            </p>
            <h1 className="mt-5 text-[2.5rem] leading-[1.02] tracking-[-0.02em] sm:text-[3.2rem] md:text-[3.7rem]">
              {t("landing.hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-[17px]">
              {t("landing.hero.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={languagePath(lang, "/recipes")}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-paper transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t("landing.hero.primary")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("landing.hero.secondary")}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2.5 text-[13px] text-muted-foreground">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-butter text-[11px] font-bold text-butter-foreground ring-2 ring-background">
                  M
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground ring-2 ring-background">
                  Y
                </span>
              </span>
              {t("landing.hero.note")}
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[520px]">
            <div className="overflow-hidden rounded-[2rem] border border-border/70 shadow-lift">
              <img
                src={media.hero.src}
                width={media.hero.width}
                height={media.hero.height}
                alt={t("landing.photoCaption")}
                crossOrigin="anonymous"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="absolute -bottom-6 -left-2 w-[248px] -rotate-2 rounded-2xl border border-border/80 bg-card p-3 shadow-lift sm:-left-6">
              <div className="flex items-center gap-3">
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                  <FoodArt variant="bake" accent="terracotta" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-[15px] leading-tight">{t("landing.card.title")}</span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">{t("landing.card.meta")}</span>
                </span>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="rooms-heading" className="border-y border-border/60 bg-card/45 py-16 md:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
          <div className="max-w-2xl">
            <h2 id="rooms-heading" className="text-[2rem] leading-tight md:text-[2.6rem]">
              {t("landing.features.title")}
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground md:text-base">{t("landing.features.subtitle")}</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map(({ href, title, body, Icon }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-paper transition-all hover:-translate-y-0.5 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/70 text-sage-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl">{title}</h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    {t("landing.features.open")}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="import-heading" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="order-2 overflow-hidden rounded-[2rem] border border-border/70 shadow-lift lg:order-1">
            <img
              src={media.table.src}
              width={media.table.width}
              height={media.table.height}
              alt={t("landing.photoTableCaption")}
              crossOrigin="anonymous"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-butter bg-butter/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-butter-foreground">
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              YouTube · Pinterest · Instagram
            </p>
            <h2 id="import-heading" className="mt-4 text-[2rem] leading-tight md:text-[2.6rem]">
              {t("landing.import.title")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">{t("landing.import.subtitle")}</p>

            <ol className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold text-secondary-foreground">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-tight">{step.title}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-6 rounded-2xl border border-border/70 bg-card px-4 py-3 text-[12.5px] leading-relaxed text-muted-foreground">
              {t("landing.import.note")}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="shared-heading" className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6 md:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-blush/45 px-6 py-10 md:px-12 md:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 id="shared-heading" className="text-[2rem] leading-tight md:text-[2.6rem]">
                {t("landing.shared.title")}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">{t("landing.shared.body")}</p>
              <ul className="mt-6 space-y-3">
                {[t("landing.shared.point1"), t("landing.shared.point2"), t("landing.shared.point3")].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] border border-border/80 bg-card p-5 shadow-lift">
              <div className="flex items-center gap-3">
                <LogoMark className="h-9 w-9" />
                <div>
                  <p className="font-display text-lg leading-none">L&apos;alimentation</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{t("kitchen.label")}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5">
                {[
                  { initial: "M", name: "Maman", tone: "bg-butter text-butter-foreground" },
                  { initial: "Y", name: t("landing.shared.you"), tone: "bg-primary text-primary-foreground" },
                ].map((member) => (
                  <li key={member.name} className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-3 py-2.5">
                    <span className="flex items-center gap-2.5">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${member.tone}`}>
                        {member.initial}
                      </span>
                      <span className="text-sm font-semibold">{member.name}</span>
                    </span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage text-sage-foreground">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl bg-secondary/70 px-3 py-2.5 text-center text-[12px] text-secondary-foreground">
                {t("landing.shared.codeHint")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="mx-auto w-full max-w-4xl px-4 pb-20 text-center md:px-6">
        <h2 id="cta-heading" className="text-[2rem] leading-tight md:text-[2.7rem]">
          {t("landing.cta.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground md:text-base">{t("landing.cta.body")}</p>
        <Link
          href={languagePath(lang, "/recipes")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-paper transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {t("landing.cta.button")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
