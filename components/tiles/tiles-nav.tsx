"use client";

import { ThemeSelector } from "@/components/theme-selector";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/projects", label: "프로젝트" },
  { href: "/posts", label: "글" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "연락" },
];

export const TilesNav = () => {
  const pathname = usePathname();

  return (
    <header className="tone-deep fixed inset-x-0 top-0 z-50 h-16 bg-background text-foreground px-5 sm:px-8 md:px-12 lg:px-16">
      <nav
        aria-label="주 네비게이션"
        className="mx-auto flex h-full max-w-[75rem] items-center justify-between gap-2 font-semibold"
      >
        <Link href="/" aria-label="안성진 홈" className="inline-flex h-11 shrink-0 items-center text-lg font-bold">
          안성진
        </Link>
        <div className="-mr-2 flex items-center">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 min-w-11 items-center justify-center px-2 text-[0.95rem] sm:px-3.5",
                  "underline-offset-8 decoration-2 hover:underline",
                  active && "underline"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeSelector />
        </div>
      </nav>
    </header>
  );
};
