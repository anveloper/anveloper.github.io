import { promises as fs } from "fs";
import matter from "gray-matter";
import path from "path";

const directory = path.join(process.cwd(), "_posts");

/** 글 목록 한 페이지의 글 수 — 3열·2열 격자가 모두 채워지는 수 */
export const POSTS_PER_PAGE = 12;

/** 본문의 첫 섹션 이미지 — 목록 썸네일과 공유 카드에 쓴다 */
export const firstImage = (content: string) => content.match(/\/images\/posts\/[^\s)"']+\.webp/)?.[0] ?? null;

// "20260112-multi-tenant-saas-architecture" → "multi-tenant-saas-architecture"
function toSlug(filename: string): string {
  return filename.replace(/\.mdx$/, "").replace(/^\d{8}-/, "");
}

export async function getAllPosts() {
  const filenames = await fs.readdir(directory);
  const posts = await Promise.all(
    filenames
      .filter((f) => f.endsWith(".mdx"))
      .map(async (filename) => {
        const content = await fs.readFile(path.join(directory, filename), "utf8");
        const { data, content: body } = matter(content);
        return { slug: toSlug(filename), frontmatter: data, image: firstImage(body) };
      })
  );
  return posts.sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1));
}

export async function getPostBySlug(slug: string) {
  const filenames = await fs.readdir(directory);
  const filename = filenames.find((f) => f.endsWith(".mdx") && toSlug(f) === slug);
  if (!filename) return null;
  const fileContents = await fs.readFile(path.join(directory, filename), "utf8");
  const { data, content } = matter(fileContents);
  return { frontmatter: data, content };
}
