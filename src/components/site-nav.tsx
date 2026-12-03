"use client";

import { BookOpen, CalendarDays, NotebookPen, Refrigerator, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { languagePath } from "@/i18n/util";
import { cn } from "@/lib/utils";

export type SiteNavLabels = {
  recipes: string;
  fridge: string;
  plan: string;
  journal: string;
  kitchen: string;
  label: string;
};

type SiteNavProps = {
  lang: string;
  labels: SiteNavLabels;
  className?: string;
  variant?: "desktop" | "mobile" | "tabs";
};

const items = [
  { href: "/recipes", key: "recipes", Icon: BookOpen },
  { href: "/fridge", key: "fridge", Icon: Refrigerator },
  { href: "/plan", key: "plan", Icon: CalendarDays },
  { href: "/journal", key: "journal", Icon: NotebookPen },
  { href: "/kitchen", key: "kitchen", Icon: Users },
] as const;

const normalizePath = (value: string) => value.replace(/\/+$/, "") || "/";

export function SiteNav({ lang, labels, className, variant = "desktop" }: SiteNavProps) {
  const pathname = usePathname() ?? "/";
  const current = normalizePath(pathname);
  const recipePath = normalizePath(languagePath(lang, "/recipe"));

  return (
    <nav aria-label={labels.label} className={className}>
      <ul
        className={cn(
          "flex items-center",
          variant === "desktop" && "gap-1",
          variant === "mobile" && "gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          variant === "tabs" && "items-stretch gap-0.5",
        )}
      >
        {items.map(({ href, key, Icon }) => {
          const target = normalizePath(languagePath(lang, href));
          const active =
            current === target ||
            current.startsWith(`${target}/`) ||
            (key === "recipes" && current === recipePath);
          return (
            <li key={href} className={variant === "tabs" ? "flex-1" : undefined}>
              <Link
                href={target}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap transition-colors",
                  variant === "tabs"
                    ? "flex h-full flex-col items-center justify-center gap-0.5 rounded-[1.15rem] px-1 py-2 text-[10px] font-bold leading-tight"
                    : "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold",
                  active
                    ? "bg-secondary text-secondary-foreground shadow-[inset_0_0_0_1.5px_hsl(var(--secondary-foreground)/0.14)]"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
                  variant === "mobile" && "px-3 py-1.5 text-[13px]",
                )}
              >
                <Icon className={variant === "tabs" ? "h-[18px] w-[18px]" : "h-4 w-4"} aria-hidden="true" />
                {labels[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
