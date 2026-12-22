import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/anveloper" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anveloper" },
  { label: "연락", href: "/contact" },
];

export const TilesFooter = () => (
  <footer className="bg-muted px-5 sm:px-8 md:px-12 lg:px-16">
    <div className="mx-auto flex max-w-[75rem] flex-wrap items-center justify-between gap-x-6 py-6">
      <span className="text-muted-foreground">© {new Date().getFullYear()} 안성진</span>
      <nav aria-label="푸터 링크" className="-mx-3 flex">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="inline-flex h-11 items-center px-3 font-medium underline-offset-4 hover:underline"
            {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  </footer>
);
