import { RecipePage, kitchenMetadata } from "@/components/kitchen/pages";
import { fallbackLng } from "@/i18n/util";

export function generateMetadata() {
  return kitchenMetadata("recipe", fallbackLng, "src/app/(root)/recipe/page.tsx");
}

export default function Page() {
  return <RecipePage lang={fallbackLng} />;
}
