import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/anveloper" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anveloper" },
  { label: "연락", href: "/contact" },
];

/** 원고지 하단 띠 — 모든 페이지 끝에 같은 띠가 붙는다 */
export const SheetFooter = () => (
  <footer className="border-t-2 border-(--rule) px-5 sm:px-8 md:px-12 lg:px-16">
    <div className="max-w-4xl mx-auto py-4 grid gap-1 sm:grid-cols-[1fr_auto_1fr] items-center text-sm text-muted-foreground">
      <span>안성진 · anveloper.dev</span>
      <nav aria-label="푸터 링크" className="flex -ml-2 sm:ml-0">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="inline-flex h-10 items-center px-2 text-foreground hover:underline decoration-(--pencil)"
            {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <span className="sm:text-right tabular-nums">© {new Date().getFullYear()}</span>
    </div>
  </footer>
);
