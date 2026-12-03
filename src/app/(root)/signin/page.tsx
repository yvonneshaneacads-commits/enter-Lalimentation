import { SignInScreen } from "@/components/auth/sign-in-screen";
import { getT } from "@/i18n/server";
import { fallbackLng } from "@/i18n/util";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata() {
  const t = await getT(fallbackLng);
  return buildPageMetadata({
    routeId: "signin",
    lang: fallbackLng,
    defaults: { title: t("seo.signin.title"), description: t("seo.signin.description") },
    file: "src/app/(root)/signin/page.tsx",
  });
}

export default function Page() {
  return <SignInScreen lang={fallbackLng} />;
}
