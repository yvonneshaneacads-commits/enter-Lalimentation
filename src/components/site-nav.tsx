"use client";

import { BookOpen, CalendarDays, NotebookPen, Refrigerator } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { languagePath } from "@/i18n/util";
import { cn } from "@/lib/utils";

export type SiteNavLabels = {
  recipes: string;
  fridge: string;
  plan: string;
  journal: string;
  label: string;
};

type SiteNavProps = {
  lang: string;
  labels: SiteNavLabels;
  className?: string;
  variant?: "desktop" | "mobile";
};

const items = [
  { href: "/recipes", key: "recipes", Icon: BookOpen },
  { href: "/fridge", key: "fridge", Icon: Refrigerator },
  { href: "/plan", key: "plan", Icon: CalendarDays },
  { href: "/journal", key: "journal", Icon: NotebookPen },
] as const;

export function SiteNav({ lang, labels, className, variant = "desktop" }: SiteNavProps) {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label={labels.label} className={className}>
      <ul
        className={cn(
          "flex items-center",
          variant === "desktop" ? "gap-1" : "gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {items.map(({ href, key, Icon }) => {
          const target = languagePath(lang, href);
          const active = pathname === target || pathname.startsWith(`${target}/`);
          return (
            <li key={href}>
              <Link
                href={target}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-secondary text-secondary-foreground shadow-[inset_0_0_0_1px_hsl(var(--border))]"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                  variant === "mobile" && "px-3 py-1.5 text-[13px]",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {labels[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
