import { JournalPage, kitchenMetadata } from "@/components/kitchen/pages";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return kitchenMetadata("journal", lang, "src/app/[lang]/journal/page.tsx");
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <JournalPage lang={lang} />;
}
