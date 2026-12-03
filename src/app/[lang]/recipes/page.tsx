import { RecipesPage, kitchenMetadata } from "@/components/kitchen/pages";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return kitchenMetadata("recipes", lang, "src/app/[lang]/recipes/page.tsx");
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <RecipesPage lang={lang} />;
}
