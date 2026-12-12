"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { TechBadge } from "@/components/skill-badge";
import { categoryGroups } from "@/lib/featured-projects";
import { FolderKanban, ListFilter, X } from "lucide-react";

type Project = {
  slug: string;
  frontmatter: Record<string, unknown>;
  thumbnail: string | null;
  icon: string | null;
};

export const ProjectList = ({ projects }: { projects: Project[] }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = Array.from(new Set(projects.flatMap((p) => (p.frontmatter.tags as string[]) ?? []))).sort();

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const filtered =
    selectedTags.length === 0
      ? projects
      : projects.filter((p) => ((p.frontmatter.tags as string[]) ?? []).some((t) => selectedTags.includes(t)));

  // 카테고리별 그룹화 (categoryGroups 순서 유지, 미분류는 마지막 ETC 그룹으로)
  const knownKeys = new Set(categoryGroups.map((g) => g.key));
  const grouped = [
    ...categoryGroups.map((g) => ({
      key: g.key,
      label: g.label,
      projects: filtered.filter((p) => p.frontmatter.category === g.key),
    })),
    {
      key: "etc",
      label: "ETC",
      projects: filtered.filter((p) => !knownKeys.has(p.frontmatter.category as string)),
    },
  ].filter((g) => g.projects.length > 0);

  return (
    <>
      <PageHeader
        title="Projects"
        description="프로젝트 포트폴리오"
        action={
          allTags.length > 0 && (
            <div className="flex items-center gap-1.5 shrink-0">
              {selectedTags.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedTags([])}
                  aria-label="필터 초기화"
                  className="size-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowFilter((v) => !v)}
                aria-label={showFilter ? "필터 닫기" : "필터 열기"}
                aria-expanded={showFilter}
                className="relative size-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
              >
                <ListFilter className="w-4 h-4" />
                {selectedTags.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] tabular-nums flex items-center justify-center">
                    {selectedTags.length}
                  </span>
                )}
              </button>
            </div>
          )
        }
      />

      {showFilter && allTags.length > 0 && (
        <div role="group" aria-label="기술 태그 필터" className="flex flex-wrap gap-1.5 mb-8">
          {allTags.map((tag) => (
            <button key={tag} type="button" onClick={() => toggleTag(tag)}>
              <Badge variant={selectedTags.includes(tag) ? "default" : "outline"} className="cursor-pointer text-xs">
                {tag}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="py-16 flex flex-col items-center">
          <FolderKanban className="w-8 h-8 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            {selectedTags.length > 0
              ? "선택한 태그에 해당하는 프로젝트가 없습니다."
              : "아직 등록된 프로젝트가 없습니다."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {grouped.map((group) => (
            <section key={group.key}>
              <h2 className="mb-3 text-sm font-semibold text-primary-sky">{group.label}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.projects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col gap-3 p-4 bg-secondary/50 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {project.icon && (
                        <img
                          src={project.icon}
                          alt=""
                          width={40}
                          height={40}
                          loading="lazy"
                          className="w-10 h-10 rounded-md shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-medium text-foreground group-hover:text-primary-sky transition-colors truncate">
                          {project.frontmatter.title as string}
                        </h3>
                        <div className="flex items-center gap-1.5">
                          <time
                            dateTime={(project.frontmatter.date as string).replace(/\./g, "-")}
                            className="text-xs text-muted-foreground"
                          >
                            {project.frontmatter.date as string}
                          </time>
                          {/* LLM·RAG가 실제 서비스에 들어간 프로젝트 표기 */}
                          {typeof project.frontmatter.ai === "string" && (
                            <Badge
                              variant="outline"
                              className="h-5 px-1.5 text-xs font-semibold border-primary-sky/50 text-primary-sky"
                              title={project.frontmatter.ai}
                            >
                              AI
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    {typeof project.frontmatter.description === "string" && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {project.frontmatter.description}
                      </p>
                    )}
                    {Array.isArray(project.frontmatter.tags) && (
                      <div className="flex flex-wrap gap-1 mt-auto">
                        {(project.frontmatter.tags as string[]).slice(0, 5).map((tag) => (
                          <TechBadge key={tag} name={tag} />
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
};
