import { HouseholdScreen } from "@/components/kitchen/household-screen";
import { KitchenGate } from "@/components/kitchen/kitchen-provider";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const t = await getT(lang);
  return buildPageMetadata({
    routeId: "kitchen",
    lang,
    defaults: { title: t("seo.kitchen.title"), description: t("seo.kitchen.description") },
    file: "src/app/[lang]/kitchen/page.tsx",
  });
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return (
    <KitchenGate lang={lang}>
      <HouseholdScreen />
    </KitchenGate>
  );
}
