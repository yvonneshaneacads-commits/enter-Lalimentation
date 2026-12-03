import { JournalPage, kitchenMetadata } from "@/components/kitchen/pages";
import { fallbackLng } from "@/i18n/util";

export function generateMetadata() {
  return kitchenMetadata("journal", fallbackLng, "src/app/(root)/journal/page.tsx");
}

export default function Page() {
  return <JournalPage lang={fallbackLng} />;
}
