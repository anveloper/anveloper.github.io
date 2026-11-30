import { getAllPosts } from "@/_posts";
import { getAllProjects } from "@/_projects";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// trailingSlash: true 라 슬래시 없는 URL 은 301 리다이렉트 → 색인 제외. 최종 URL 만 넣는다.
const BASE_URL = "https://anveloper.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const projects = await getAllProjects();

  const postTotalPages = Math.ceil(posts.length / 10);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/skills/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/education/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/posts/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/projects/`, changeFrequency: "weekly", priority: 0.9 },
  ];

  const postPaginationPages: MetadataRoute.Sitemap = Array.from({ length: postTotalPages - 1 }, (_, i) => ({
    url: `${BASE_URL}/posts/${i + 2}/`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/posts/${post.slug}/`,
    lastModified: new Date(post.frontmatter.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}/`,
    lastModified: new Date(project.frontmatter.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...postPaginationPages, ...postPages, ...projectPages];
}
