import { RecipesPage, kitchenMetadata } from "@/components/kitchen/pages";
import { fallbackLng } from "@/i18n/util";

export function generateMetadata() {
  return kitchenMetadata("recipes", fallbackLng, "src/app/(root)/recipes/page.tsx");
}

export default function Page() {
  return <RecipesPage lang={fallbackLng} />;
}
