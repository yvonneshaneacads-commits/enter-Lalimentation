import type { ReactNode } from "react";

import { DemoNotice } from "@/components/kitchen/demo-notice";

type KitchenPageProps = {
  lang: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function KitchenPage({ lang, title, description, children }: KitchenPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-5 md:px-6 md:pt-8">
      <DemoNotice lang={lang} />
      <header className="mt-6 md:mt-8">
        <h1 className="text-[2rem] leading-[1.05] md:text-[2.75rem]">{title}</h1>
        <p className="mt-2 max-w-xl text-[15px] text-muted-foreground md:text-base">{description}</p>
      </header>
      <div className="mt-6 md:mt-8">{children}</div>
    </div>
  );
}
