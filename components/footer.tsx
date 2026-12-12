import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/anveloper" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anveloper" },
  { label: "Contact", href: "/contact" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border px-5 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-1 sm:gap-2 text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} anveloper.dev</span>
        <nav aria-label="푸터 링크" className="flex items-center gap-1 sm:-mr-2">
          {links.map((link, i) => (
            <span key={link.label} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden>·</span>}
              <Link
                href={link.href}
                className="inline-flex h-10 items-center px-2 rounded-md hover:text-foreground transition-colors"
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
};
