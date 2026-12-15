import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/_projects";
import { ProjectFeed } from "@/components/manuscript/project-feed";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { ProjectList } from "@/components/project-list";
import { Skin } from "@/components/skin";
import { toFeedProject } from "@/lib/project-feed";

export const metadata: Metadata = { title: "Projects", description: "참여한 프로젝트 목록" };

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const feed = projects.map(toFeedProject);

  return (
    <PageContainer>
      <Skin
        manuscript={
          <>
            <PageHeader title="Projects" sheetTitle="프로젝트" description="프로젝트 포트폴리오" />
            <h2 className="sr-only">프로젝트 원고 묶음</h2>
            <ProjectFeed projects={feed} />
            {/* 목차 — 원고 묶음을 넘기지 않고도 전체를 훑을 수 있게 */}
            <h2 className="mt-14 mb-3 text-sm font-semibold text-foreground">전체 목차</h2>
            <ol className="border-t border-(--rule-soft)">
              {feed.map((p) => (
                <li key={p.slug} className="border-b border-(--rule-soft)">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="grid gap-0.5 sm:grid-cols-[10rem_1fr_auto] sm:gap-6 py-3 group"
                  >
                    <span className="text-sm text-muted-foreground tabular-nums">{p.period.split(" (")[0]}</span>
                    <span className="font-medium text-foreground group-hover:underline decoration-(--pencil)">
                      {p.title}
                    </span>
                    <span className="text-sm text-muted-foreground">{p.group}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        }
        classic={<ProjectList projects={projects} />}
      />
    </PageContainer>
  );
}
