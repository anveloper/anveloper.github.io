import type { PostCard } from "@/components/tiles/post-grid";

type PostEntry = { slug: string; frontmatter: Record<string, unknown>; image: string | null };

export const toPostCard = ({ slug, frontmatter: f, image }: PostEntry): PostCard => ({
  slug,
  title: String(f.title ?? slug),
  date: String(f.date ?? ""),
  description: String(f.description ?? ""),
  image,
});
