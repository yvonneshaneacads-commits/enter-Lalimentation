import type { ReactNode } from "react";

import { DoodleSparkle } from "@/components/brand/mascot";

type KitchenPageProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function KitchenPage({ title, description, children }: KitchenPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-5 md:px-6 md:pt-8">
      <header className="relative mt-6 md:mt-8">
        <DoodleSparkle className="absolute -right-1 -top-5 h-6 w-6 rotate-12 text-primary/50 md:right-4" />
        <h1 className="text-[2.15rem] leading-[1.02] md:text-[3rem]">{title}</h1>
        <p className="mt-2 max-w-xl text-[15px] text-muted-foreground md:text-base">{description}</p>
      </header>
      <div className="mt-6 md:mt-8">{children}</div>
    </div>
  );
}
