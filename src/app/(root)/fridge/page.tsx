import { FridgePage, kitchenMetadata } from "@/components/kitchen/pages";
import { fallbackLng } from "@/i18n/util";

export function generateMetadata() {
  return kitchenMetadata("fridge", fallbackLng, "src/app/(root)/fridge/page.tsx");
}

export default function Page() {
  return <FridgePage lang={fallbackLng} />;
}
