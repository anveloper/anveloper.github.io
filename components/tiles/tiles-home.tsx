import { type PostCard, PostGrid } from "@/components/tiles/post-grid";
import { ProjectPanels } from "@/components/tiles/project-panels";
import { ScanlineStory } from "@/components/tiles/scanline-story";
import { StripeEdge } from "@/components/tiles/stripe-edge";
import type { ProjectTile } from "@/lib/project-tiles";
import { skillCategories } from "@/lib/skill-data";
import { storySteps, timeline } from "@/lib/timeline-data";
import Link from "next/link";

const contacts = [
  { label: "이메일", href: "mailto:hello@anveloper.dev", value: "hello@anveloper.dev" },
  { label: "GitHub", href: "https://github.com/anveloper", value: "github.com/anveloper" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anveloper/", value: "linkedin.com/in/anveloper" },
];

const MoreLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="inline-flex min-h-11 shrink-0 items-center font-semibold underline decoration-border decoration-2 underline-offset-4 hover:decoration-current"
  >
    {children}
  </Link>
);

const SectionHeading = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6">
    <h2 className="text-2xl font-bold tracking-tight md:text-[1.7rem]">{title}</h2>
    {children}
  </div>
);

type TilesHomeProps = { tiles: ProjectTile[]; projectCount: number; posts: PostCard[]; postCount: number };

/** 기본 스킨 홈 — 선으로 그린 이력 → 프로젝트 → 글 → 경력·기술·연락 */
export const TilesHome = ({ tiles, projectCount, posts, postCount }: TilesHomeProps) => (
  <>
    <ScanlineStory steps={storySteps}>
      <h1 className="max-w-[17em]">커머스 플랫폼과 AI 서비스를 만드는 개발자 안성진입니다</h1>
      <p className="mt-4 max-w-[27em] leading-relaxed text-muted-foreground md:text-lg">
        개발팀장으로 일하며 설계부터 배포까지 맡고 있습니다.
      </p>
    </ScanlineStory>

    <section aria-label="프로젝트">
      <ProjectPanels tiles={tiles} />
    </section>

    <div className="relative bg-background px-5 pt-14 pb-24 sm:px-8 md:px-12 md:pt-20 lg:px-16">
      <StripeEdge color="var(--background)" />
      <div className="mx-auto max-w-[75rem]">
        <MoreLink href="/projects">프로젝트 {projectCount}개 모두 보기</MoreLink>

        <section className="mt-20 md:mt-24">
          <SectionHeading title="만들면서 쓴 글">
            <MoreLink href="/posts">글 {postCount}개 모두 보기</MoreLink>
          </SectionHeading>
          <PostGrid posts={posts} headingLevel="h3" />
        </section>

        <div className="mt-20 grid gap-16 md:mt-24 lg:grid-cols-2 lg:gap-20">
          <section>
            <SectionHeading title="경력과 교육">
              <MoreLink href="/education">자세히 보기</MoreLink>
            </SectionHeading>
            <ol className="space-y-5">
              {timeline.map((item) => (
                <li key={`${item.title}-${item.period}`}>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-muted-foreground">
                    {item.organization}
                    <span className="block text-sm tabular-nums">{item.period}</span>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-16">
            <section>
              <SectionHeading title="기술">
                <MoreLink href="/skills">자세히 보기</MoreLink>
              </SectionHeading>
              <dl className="space-y-4">
                {skillCategories.map((c) => (
                  <div key={c.title} className="sm:grid sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className="font-semibold">{c.title}</dt>
                    <dd className="text-muted-foreground">{c.skills.map((s) => s.name).join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <SectionHeading title="연락" />
              <ul>
                {contacts.map((c) => (
                  <li key={c.label} className="sm:grid sm:grid-cols-[7rem_1fr] sm:items-center sm:gap-4">
                    <span className="font-semibold">{c.label}</span>
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex min-h-11 items-center break-all underline decoration-border decoration-2 underline-offset-4 hover:decoration-current"
                    >
                      {c.value}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  </>
);
