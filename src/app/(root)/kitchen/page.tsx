import { HouseholdScreen } from "@/components/kitchen/household-screen";
import { KitchenGate } from "@/components/kitchen/kitchen-provider";
import { getT } from "@/i18n/server";
import { fallbackLng } from "@/i18n/util";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "kitchen",
    lang: fallbackLng,
    defaults: { title: t("seo.kitchen.title"), description: t("seo.kitchen.description") },
    file: "src/app/(root)/kitchen/page.tsx",
  });
}

export default function Page() {
  return (
    <KitchenGate lang={fallbackLng}>
      <HouseholdScreen />
    </KitchenGate>
  );
}
