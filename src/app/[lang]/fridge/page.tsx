import { FridgePage, kitchenMetadata } from "@/components/kitchen/pages";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return kitchenMetadata("fridge", lang, "src/app/[lang]/fridge/page.tsx");
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <FridgePage lang={lang} />;
}
