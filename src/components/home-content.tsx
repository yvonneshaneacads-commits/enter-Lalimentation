import { ArrowRight, BookOpen, CalendarDays, HeartHandshake, Link2, NotebookPen, Refrigerator, Sparkles } from "lucide-react";
import Link from "next/link";

import { LogoMark } from "@/components/brand/logo";
import { DoodleCroissant, DoodleHeart, DoodleSparkle, DoodleStar, KitchenMascot } from "@/components/brand/mascot";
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

const roomTones = [
  "bg-secondary text-secondary-foreground",
  "bg-butter text-butter-foreground",
  "bg-blush text-blush-foreground",
  "bg-card text-foreground",
];

export async function HomeContent({ lang }: { lang: string }) {
  const t = await getT(lang);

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

      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="relative">
            <DoodleStar className="absolute -left-2 -top-6 h-6 w-6 rotate-[-12deg] text-primary/70" />
            <p className="script-label text-[1.65rem] leading-none">{t("landing.eyebrow")}</p>
            <h1 className="mt-2 text-[2.6rem] leading-[1.02] sm:text-[3.3rem] md:text-[3.9rem]">
              {t("landing.hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft md:text-[17px]">
              {t("landing.hero.subtitle")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={languagePath(lang, "/recipes")}
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-paper transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t("landing.hero.primary")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border-2 border-secondary-foreground/15 bg-secondary px-5 py-3.5 text-sm font-bold text-secondary-foreground transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("landing.hero.secondary")}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2.5 text-[13px] text-muted-foreground">
              <span className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-butter text-[11px] font-bold text-butter-foreground">
                  M
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary text-[11px] font-bold text-primary-foreground">
                  Y
                </span>
              </span>
              {t("landing.hero.note")}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[540px]">
            <DoodleHeart className="absolute -left-5 top-10 h-7 w-7 rotate-[-14deg] text-primary/60" />
            <DoodleSparkle className="absolute -right-3 top-3 h-6 w-6 text-secondary-foreground/50" />
            <DoodleCroissant className="absolute -bottom-6 right-6 h-9 w-14 rotate-[8deg] text-butter-foreground/70" />

            <div className="relative overflow-hidden rounded-[2.6rem] border border-border/80 bg-secondary/70 p-4 shadow-lift">
              <div className="rounded-[2rem] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.6)_1px,transparent_0)] bg-[length:16px_16px] px-2 py-4">
                <div className="flex items-center justify-between px-3">
                  <span className="font-hand text-[1.4rem] text-secondary-foreground">{t("kitchen.label")}</span>
                  <span className="rounded-full border border-secondary-foreground/15 bg-card/80 px-3 py-1 font-hand text-[1rem] text-secondary-foreground">
                    L&apos;alimentation
                  </span>
                </div>
                <KitchenMascot className="mx-auto mt-1 max-h-[320px]" />
              </div>

              <div className="absolute -bottom-5 left-4 w-[240px] rotate-[-2deg] rounded-[1.4rem] border border-border/80 bg-card p-3 shadow-lift">
                <div className="flex items-center gap-3">
                  <span className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
                    <FoodArt variant="bake" accent="terracotta" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-[15px] font-semibold leading-tight">
                      {t("landing.card.title")}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">{t("landing.card.meta")}</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-4 flex -rotate-6 items-center gap-1.5 rounded-full border border-primary bg-primary px-3.5 py-1.5 text-[11px] font-bold text-primary-foreground shadow-sticker">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              {t("kitchen.members")}
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="rooms-heading" className="border-y border-border/60 bg-card/45 py-16 md:py-20">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
          <div className="max-w-2xl">
            <p className="script-label text-[1.5rem] leading-none">{t("landing.features.eyebrow")}</p>
            <h2 id="rooms-heading" className="mt-1 text-[2rem] leading-tight md:text-[2.6rem]">
              {t("landing.features.title")}
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground md:text-base">{t("landing.features.subtitle")}</p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map(({ href, title, body, Icon }, index) => (
              <li key={title}>
                <Link
                  href={href}
                  className={`group flex h-full flex-col rounded-[1.85rem] border border-border/70 p-5 shadow-paper transition-transform hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${roomTones[index]}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border/40 bg-card/85 text-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl">{title}</h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed opacity-80">{body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold">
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
          <div className="relative order-2 lg:order-1">
            <div className="-rotate-2 rounded-[2rem] border border-border/80 bg-card p-3 shadow-lift">
              <img
                src={media.table.src}
                width={media.table.width}
                height={media.table.height}
                alt={t("landing.photoTableCaption")}
                crossOrigin="anonymous"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 flex rotate-3 items-center gap-2 rounded-full border border-border/80 bg-card px-4 py-2 text-[12px] font-bold text-foreground shadow-sticker">
              <Link2 className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("landing.import.badge")}
            </div>
            <DoodleSparkle className="absolute -left-5 top-6 h-7 w-7 text-primary/60" />
          </div>

          <div className="order-1 lg:order-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-butter-foreground/10 bg-butter px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-butter-foreground">
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              YouTube · Pinterest · Instagram
            </p>
            <h2 id="import-heading" className="mt-4 text-[2rem] leading-tight md:text-[2.6rem]">
              {t("landing.import.title")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">{t("landing.import.subtitle")}</p>

            <ol className="mt-6 space-y-3">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-3.5 rounded-[1.4rem] border border-border/60 bg-card px-4 py-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                      index === 1 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-tight">{step.title}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-5 rounded-[1.4rem] bg-secondary/70 px-4 py-3 text-[12.5px] leading-relaxed text-secondary-foreground">
              {t("landing.import.note")}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="shared-heading" className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6 md:pb-24">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-border/70 bg-secondary px-6 py-10 shadow-paper md:px-12 md:py-14">
          <DoodleCroissant className="absolute right-8 top-8 hidden h-10 w-16 rotate-12 text-secondary-foreground/25 md:block" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="script-label text-[1.5rem] leading-none">{t("landing.shared.eyebrow")}</p>
              <h2 id="shared-heading" className="mt-1 text-[2rem] leading-tight text-secondary-foreground md:text-[2.6rem]">
                {t("landing.shared.title")}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-secondary-foreground/80">
                {t("landing.shared.body")}
              </p>
              <ul className="mt-6 space-y-3">
                {[t("landing.shared.point1"), t("landing.shared.point2"), t("landing.shared.point3")].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-secondary-foreground">
                    <span className="mt-1.5 flex h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.8rem] border border-border/80 bg-card p-5 shadow-lift">
              <div className="flex items-center gap-3">
                <LogoMark className="h-11 w-11" />
                <div>
                  <p className="font-hand text-[1.45rem] leading-none">L&apos;alimentation</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{t("kitchen.label")}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5">
                {[
                  { initial: "M", name: "Maman", tone: "bg-butter text-butter-foreground" },
                  { initial: "Y", name: t("landing.shared.you"), tone: "bg-primary text-primary-foreground" },
                ].map((member) => (
                  <li key={member.name} className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background px-3 py-2.5">
                    <span className="flex items-center gap-2.5">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${member.tone}`}>
                        {member.initial}
                      </span>
                      <span className="text-sm font-bold">{member.name}</span>
                    </span>
                    <Sparkles className="h-4 w-4 text-primary/50" aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl bg-secondary/70 px-3 py-2.5 text-center text-[12px] font-semibold text-secondary-foreground">
                {t("landing.shared.codeHint")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="mx-auto w-full max-w-4xl px-4 pb-20 md:px-6">
        <div className="relative overflow-hidden rounded-[2.4rem] border border-border/70 bg-card px-6 py-12 text-center shadow-lift md:px-12">
          <DoodleHeart className="absolute left-8 top-8 h-7 w-7 text-primary/40" />
          <DoodleStar className="absolute right-10 top-10 h-7 w-7 text-secondary-foreground/30" />
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <LogoMark className="h-12 w-12" />
          </span>
          <h2 id="cta-heading" className="mt-4 text-[2rem] leading-tight md:text-[2.7rem]">
            {t("landing.cta.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-muted-foreground md:text-base">{t("landing.cta.body")}</p>
          <Link
            href={languagePath(lang, "/recipes")}
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-primary bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-paper transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t("landing.cta.button")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
