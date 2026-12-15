import type { FeedProject } from "@/components/manuscript/project-feed";
import { categoryGroups, featuredProjects } from "@/lib/featured-projects";

type ProjectEntry = {
  slug: string;
  frontmatter: Record<string, unknown>;
  thumbnail: string | null;
  icon: string | null;
};

const groupLabel = new Map(categoryGroups.map((g) => [g.key, g.label]));
const shortSummary = new Map(featuredProjects.map((f) => [f.slug, f.summary]));

/** _projects 항목을 원고 묶음 한 장으로 — 큐레이션 요약이 있으면 그것을, 없으면 MDX description 을 쓴다 */
export const toFeedProject = (p: ProjectEntry): FeedProject => ({
  slug: p.slug,
  title: String(p.frontmatter.title ?? p.slug),
  period: String(p.frontmatter.period ?? p.frontmatter.date ?? ""),
  role: String(p.frontmatter.role ?? ""),
  group: groupLabel.get(String(p.frontmatter.category)) ?? "ETC",
  summary: shortSummary.get(p.slug) ?? String(p.frontmatter.description ?? ""),
  image: p.thumbnail ?? p.icon,
});

/** 홈 — featured-projects 의 순서를 따른다 */
export const toFeaturedFeed = (all: ProjectEntry[]): FeedProject[] => {
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  return featuredProjects.flatMap((f) => {
    const p = bySlug.get(f.slug);
    return p ? [toFeedProject(p)] : [];
  });
};
