import { PageContainer } from "@/components/page-container";
import { SkillBadge } from "@/components/skill-badge";
import { TextType } from "@/components/text-type";
import type { HomeProjectGroup } from "@/lib/featured-projects";
import { skillCategories } from "@/lib/skill-data";
import { timeline } from "@/lib/timeline-data";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Code } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// About Data
const aboutPhrases = [
  "빠르게 습득하고, 확실하게 쓰는 개발자 안성진입니다.",
  "교육·실무 어디서든 상급 이상을 달성해온 개발자 안성진입니다.",
  "조기 출근, 야근, 긴급 소집에 익숙한 개발자 안성진입니다.😉",
  "先入後出(선입후출), STACK처럼 가장 처음부터 끝까지 마무리하는 개발자 안성진입니다.",
  "Java에서 시작해 Next.js·TypeScript·Prisma로 전환한 개발자 안성진입니다.",
  "Vanilla JS만으로도 웹을 만들 수 있는 개발자 안성진입니다.",
  "PHP를 React, Remix.js로 마이그레이션한 개발자 안성진입니다.",
];

// Contact Data
const contactLinks = [
  {
    title: "Email",
    href: "mailto:hello@anveloper.dev",
    value: "hello@anveloper.dev",
  },
  {
    title: "GitHub",
    href: "https://github.com/anveloper",
    value: "anveloper",
  },
];

type SectionProps = { title: string; href?: string; children: React.ReactNode };

/** 홈 섹션 — 문장형 제목 + (있으면) 전체 보기 링크. 터치 기기에서도 링크가 보이도록 hover 에 숨기지 않는다 */
const Section = ({ title, href, children }: SectionProps) => (
  <section className="mb-14 md:mb-20 last:mb-0">
    <div className="mb-5 md:mb-6 flex items-baseline justify-between gap-4">
      <h2 className="text-lg md:text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      {href && (
        <Link
          href={href}
          className="-my-2 -mr-2 inline-flex h-10 items-center gap-1 px-2 rounded-md text-sm text-muted-foreground hover:text-primary-sky transition-colors"
        >
          전체 보기
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
        </Link>
      )}
    </div>
    {children}
  </section>
);

export const HomeView = ({ groupedProjects }: { groupedProjects: HomeProjectGroup[] }) => {
  return (
    <PageContainer>
      {/* Hero — 페이지의 유일한 등장 모션 (CSS 라 JS 없이도 보이고, reduced-motion 에서 즉시 표시) */}
      <section className="mb-10 md:mb-14 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
        <div className="flex items-center gap-4 md:gap-5">
          <div className="relative shrink-0">
            <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden ring-2 ring-primary-sky/20">
              <Image src="/profile.webp" alt="안성진 프로필" fill sizes="80px" className="object-cover" priority />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 md:w-6 md:h-6 bg-primary-sky rounded-full border-2 border-background flex items-center justify-center">
              <Code className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" aria-hidden />
            </div>
          </div>
          <div className="min-w-0 flex flex-col gap-1">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">안성진</h1>
            <p className="text-sm md:text-base font-medium text-muted-foreground">
              Full-Stack Developer, Dev Team Lead / Manager
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">언어로 세상을 표현하는 개발자</p>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          <p className="text-base md:text-lg text-muted-foreground">오늘의 쓸모를 다하는 사람,</p>
          {/* 가장 긴 문구가 줄바꿈돼도 아래 섹션이 밀리지 않도록 높이를 예약한다 */}
          <p className="mt-2 text-2xl md:text-4xl font-bold leading-snug tracking-tight text-foreground min-h-[8.25rem] sm:min-h-[6rem] md:min-h-[5.6rem]">
            <TextType
              text={aboutPhrases}
              typingSpeed={40}
              deletingSpeed={25}
              pauseDuration={2000}
              highlightText="개발자 안성진"
              highlightClassName="text-primary-sky"
              cursorClassName="text-primary-sky font-normal"
            />
          </p>
        </div>
      </section>

      <Section title="Technical stack" href="/skills">
        <div className="flex flex-col gap-4">
          {skillCategories.map((category) => (
            <div key={category.title} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
              <span className="sm:w-28 sm:pt-0.5 text-xs md:text-sm font-semibold text-primary-sky shrink-0">
                {category.title}
              </span>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Milestones" href="/education">
        <ol className="flex flex-col border-l border-border ml-1 pl-5 md:pl-6 gap-5">
          {timeline.map((item, index) => (
            <li key={`${item.title}-${index}`} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-[1.6rem] md:-left-[1.85rem] top-[0.3rem] md:top-[0.4rem] w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ring-4 ring-background",
                  index === 0 ? "bg-primary-sky" : "bg-muted-foreground/40"
                )}
              />
              <p className="text-sm md:text-base font-semibold text-foreground leading-snug">
                {item.title}
                <span className="font-normal text-muted-foreground"> · {item.organization}</span>
              </p>
              <p className={cn("text-xs md:text-sm mt-1", index === 0 ? "text-primary-sky" : "text-muted-foreground")}>
                {item.period}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Featured projects" href="/projects">
        <div className="flex flex-col gap-8 md:gap-10">
          {groupedProjects.map((group) => (
            <div key={group.key}>
              <h3 className="mb-3 text-sm font-semibold text-primary-sky">{group.label}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                {group.projects.map((project, index) => {
                  const isLastOdd = index === group.projects.length - 1 && group.projects.length % 2 !== 0;
                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className={cn(
                        "group p-4 bg-secondary/60 rounded-lg hover:bg-accent transition-colors",
                        "flex flex-col gap-2.5",
                        isLastOdd && "sm:col-span-2 sm:flex-row sm:items-center sm:gap-4"
                      )}
                    >
                      {project.icon && (
                        <img
                          src={project.icon}
                          alt=""
                          width={36}
                          height={36}
                          loading="lazy"
                          className="w-9 h-9 rounded-md shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-semibold text-foreground group-hover:text-primary-sky transition-colors truncate">
                          {project.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-snug mt-0.5 line-clamp-2 sm:line-clamp-1">
                          {project.summary}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-1.5 py-0.5 bg-background text-muted-foreground rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Connect">
        <div className="flex flex-col gap-2">
          {contactLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              {...(link.title !== "Email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-3 min-h-12 px-4 bg-secondary/60 rounded-lg hover:bg-accent transition-colors"
            >
              <span className="w-14 shrink-0 text-xs text-muted-foreground">{link.title}</span>
              <span className="min-w-0 truncate text-sm font-medium text-foreground">{link.value}</span>
              <ArrowUpRight
                className="w-4 h-4 ml-auto shrink-0 text-muted-foreground group-hover:text-primary-sky transition-colors"
                aria-hidden
              />
            </a>
          ))}
        </div>
      </Section>
    </PageContainer>
  );
};
