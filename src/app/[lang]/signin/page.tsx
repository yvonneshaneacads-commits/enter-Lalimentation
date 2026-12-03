import { SignInScreen } from "@/components/auth/sign-in-screen";
import { getT } from "@/i18n/server";
import { buildPageMetadata } from "@/seo/metadata";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const t = await getT(lang);
  return buildPageMetadata({
    routeId: "signin",
    lang,
    defaults: { title: t("seo.signin.title"), description: t("seo.signin.description") },
    file: "src/app/[lang]/signin/page.tsx",
  });
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  return <SignInScreen lang={lang} />;
}
