import type { Metadata } from "next";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Contact",
  description: "프로젝트 협업, 채용 문의, 기술적인 질문 등 편하게 연락주세요",
};

const contactLinks = [
  {
    title: "Email",
    href: "mailto:hello@anveloper.dev",
    value: "hello@anveloper.dev",
    external: false,
  },
  {
    title: "GitHub",
    href: "https://github.com/anveloper",
    value: "anveloper",
    external: true,
  },
  // TODO: 수정중
  // {
  //   title: "Resume",
  //   href: "https://anveloper-dev.notion.site/ca13ffc984be4ce399d73659aebbe303",
  //   value: "Notion",
  //   external: true,
  // },
];

const ContactPage = () => {
  return (
    <PageContainer>
      <PageHeader
        title="Contact"
        sheetTitle="연락"
        description="프로젝트 협업, 채용 문의, 기술적인 질문 등 편하게 연락주세요"
      />

      <ul className="border-t border-border/60">
        {contactLinks.map((link) => (
          <li key={link.title} className="flex items-center gap-4 min-h-14 border-b border-border/60">
            <span className="text-sm font-semibold text-foreground w-16 shrink-0">{link.title}</span>
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="min-w-0 truncate py-3 text-sm md:text-base text-muted-foreground underline underline-offset-4 decoration-border hover:text-primary-sky hover:decoration-primary-sky transition-colors"
            >
              {link.value}
            </a>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
};

export default ContactPage;
