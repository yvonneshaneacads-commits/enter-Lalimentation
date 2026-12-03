import { PlanPage, kitchenMetadata } from "@/components/kitchen/pages";
import { fallbackLng } from "@/i18n/util";

export function generateMetadata() {
  return kitchenMetadata("plan", fallbackLng, "src/app/(root)/plan/page.tsx");
}

export default function Page() {
  return <PlanPage lang={fallbackLng} />;
}
