import { getAllPosts } from "@/_posts";
import { getAllProjects } from "@/_projects";
import { HomeView } from "@/app/home-view";
import { Skin } from "@/components/skin";
import { TilesHome } from "@/components/tiles/tiles-home";
import { toPostCard } from "@/lib/post-card";
import { categoryGroups, type HomeProjectGroup } from "@/lib/project-groups";
import { toProjectTile } from "@/lib/project-tiles";

const HOME_TILES = 6;
const HOME_POSTS = 6;

const HomePage = async () => {
  const [projects, posts] = await Promise.all([getAllProjects(), getAllPosts()]);

  // 최신순으로 `tile` 이 있는 프로젝트만 — 새 프로젝트가 맨 앞에 오고 오래된 것은 /projects 로 밀려난다
  const tiles = projects
    .map(toProjectTile)
    .filter((t) => t.featured)
    .slice(0, HOME_TILES);

  const groupedProjects: HomeProjectGroup[] = categoryGroups
    .map((group) => ({
      key: group.key,
      label: group.label,
      projects: projects
        .filter((p) => p.frontmatter.category === group.key)
        .map((p) => ({
          slug: p.slug,
          title: p.frontmatter.title as string,
          summary: (p.frontmatter.summary ?? p.frontmatter.description ?? "") as string,
          tags: (p.frontmatter.tags as string[]) ?? [],
          icon: p.icon,
        })),
    }))
    .filter((group) => group.projects.length > 0);

  return (
    <Skin
      tiles={
        <TilesHome
          tiles={tiles}
          projectCount={projects.length}
          posts={posts.slice(0, HOME_POSTS).map(toPostCard)}
          postCount={posts.length}
        />
      }
      classic={<HomeView groupedProjects={groupedProjects} />}
    />
  );
};

export default HomePage;
