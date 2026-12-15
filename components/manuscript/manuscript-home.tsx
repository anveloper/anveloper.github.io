import { Cells } from "@/components/manuscript/cells";
import { type FeedProject, ProjectFeed } from "@/components/manuscript/project-feed";
import { SheetHeading } from "@/components/manuscript/sheet-heading";
import { skillCategories } from "@/lib/skill-data";
import { timeline } from "@/lib/timeline-data";
import Image from "next/image";

const contacts = [
  { label: "Email", href: "mailto:hello@anveloper.dev", value: "hello@anveloper.dev" },
  { label: "GitHub", href: "https://github.com/anveloper", value: "github.com/anveloper" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anveloper/", value: "linkedin.com/in/anveloper" },
];

const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="mt-[calc(var(--cell)*2)]">{children}</section>
);

/** 원고지 스킨 홈 — 첫 장(이름·문구) → 원고 묶음(프로젝트) → 기술 → 이력 → 연락 */
export const ManuscriptHome = ({ projects }: { projects: FeedProject[] }) => (
  <div className="pt-24 pb-16 md:pt-28 md:pb-24 px-5 sm:px-8 md:px-12 lg:px-16">
    <div className="max-w-4xl mx-auto">
      {/* 첫 장 — 이름·문구와 원고 묶음까지가 첫 화면의 구성이다 */}
      <div id="first-sheet">
        <section className="grid gap-6 md:grid-cols-[1fr_auto] md:gap-10 items-start">
          <div className="min-w-0">
            <h1 className="sr-only">안성진</h1>
            <p className="sr-only">언어로 세상을 표현하는 개발자. 오늘의 쓸모를 다하는 사람,</p>
            <Cells
              lines={["안성진"]}
              ink
              className="[--cell:4.5rem] md:[--cell:5.5rem]"
              cellClassName="text-4xl md:text-5xl font-bold"
            />
            <Cells
              lines={["언어로 세상을 표현하는 개발자", "오늘의 쓸모를 다하는 사람,"]}
              indent
              ink
              className="mt-[calc(var(--cell)*0.6)]"
              cellClassName="text-lg md:text-2xl"
            />
            <p className="mt-6 text-sm md:text-base text-muted-foreground">
              Full-Stack Developer, Dev Team Lead / Manager
            </p>
          </div>
          <div className="hidden md:block w-32 border-2 border-(--rule) bg-card p-1.5">
            <Image
              src="/profile.webp"
              alt="안성진 프로필 사진"
              width={120}
              height={150}
              sizes="120px"
              className="w-full aspect-[4/5] object-cover"
              priority
            />
          </div>
        </section>

        <Section>
          <SheetHeading title="프로젝트" href="/projects" className="mb-5" />
          <ProjectFeed projects={projects} />
        </Section>
      </div>

      <Section>
        <SheetHeading title="기술" href="/skills" className="mb-5" />
        <dl className="border-t border-(--rule-soft)">
          {skillCategories.map((c) => (
            <div
              key={c.title}
              className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 py-3 border-b border-(--rule-soft)"
            >
              <dt className="text-sm font-semibold text-foreground">{c.title}</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                {c.skills.map((s) => (
                  <span key={s.name}>{s.name}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SheetHeading title="이력" href="/education" className="mb-5" />
        <ol className="border-t border-(--rule-soft)">
          {timeline.map((item) => (
            <li
              key={`${item.title}-${item.period}`}
              className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6 py-3 border-b border-(--rule-soft)"
            >
              <span className="text-sm text-muted-foreground tabular-nums">{item.period}</span>
              <p className="text-sm md:text-base text-foreground">
                <span className="font-semibold">{item.title}</span>
                <span className="text-muted-foreground">, {item.organization}</span>
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SheetHeading title="연락" className="mb-5" />
        <ul className="border-t border-(--rule-soft)">
          {contacts.map((c) => (
            <li
              key={c.label}
              className="grid sm:grid-cols-[9rem_1fr] sm:gap-6 py-1 border-b border-(--rule-soft) items-center"
            >
              <span className="pt-2 sm:pt-0 text-sm font-semibold text-foreground">{c.label}</span>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-11 items-center text-sm md:text-base text-foreground underline decoration-(--pencil) decoration-1 hover:decoration-(--ink) break-all"
              >
                {c.value}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  </div>
);
