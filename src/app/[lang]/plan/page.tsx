import { PlanPage, kitchenMetadata } from "@/components/kitchen/pages";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  return kitchenMetadata("plan", lang, "src/app/[lang]/plan/page.tsx");
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <PlanPage lang={lang} />;
}
