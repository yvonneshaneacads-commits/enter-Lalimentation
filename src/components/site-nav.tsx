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
  variant?: "desktop" | "mobile";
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
          variant === "desktop" ? "gap-1" : "gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {items.map(({ href, key, Icon }) => {
          const target = normalizePath(languagePath(lang, href));
          const active =
            current === target ||
            current.startsWith(`${target}/`) ||
            (key === "recipes" && current === recipePath);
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
