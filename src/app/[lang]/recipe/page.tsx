import { RecipePage, kitchenMetadata } from "@/components/kitchen/pages";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return kitchenMetadata("recipe", lang, "src/app/[lang]/recipe/page.tsx");
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <RecipePage lang={lang} />;
}
