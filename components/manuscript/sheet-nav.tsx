"use client";

import { ThemeSelector } from "@/components/theme-selector";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/projects", label: "프로젝트" },
  { href: "/posts", label: "글" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "연락", wide: true },
];

/** 원고지 스킨 헤더 — 괘선 한 줄. 로고는 이름 세 칸 */
export const SheetNav = () => {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 bg-background border-b-2 border-(--rule) px-3 sm:px-8 md:px-12 lg:px-16">
      <nav aria-label="주 네비게이션" className="h-full max-w-4xl mx-auto flex items-center justify-between gap-2">
        <Link href="/" aria-label="안성진 홈" className="flex shrink-0">
          {Array.from("안성진").map((ch) => (
            <span
              key={ch}
              aria-hidden
              className="-ml-px first:ml-0 size-8 inline-flex items-center justify-center border border-(--rule) font-serif font-bold text-base"
            >
              {ch}
            </span>
          ))}
        </Link>

        <div className="flex items-center">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "h-10 px-2.5 sm:px-3 items-center text-[15px] font-medium",
                  item.wide ? "hidden sm:inline-flex" : "inline-flex",
                  // 선택은 칸을 채우고, 호버는 연필 밑줄
                  active
                    ? "bg-foreground text-background"
                    : "text-foreground hover:underline decoration-(--pencil) decoration-1"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <span aria-hidden className="w-px h-5 bg-(--rule) mx-1.5" />
          <ThemeSelector />
        </div>
      </nav>
    </header>
  );
};
