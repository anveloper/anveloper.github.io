import Link from "next/link";

export type PostCard = { slug: string; title: string; date: string; description: string; image: string | null };

type PostGridProps = { posts: PostCard[]; headingLevel: "h2" | "h3" };

export const PostGrid = ({ posts, headingLevel: Heading }: PostGridProps) => (
  <ul className="grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
    {posts.map((post) => (
      <li key={post.slug}>
        <Link href={`/posts/${post.slug}`} className="group block">
          <div data-progress className="scan-blinds aspect-[16/10] overflow-hidden rounded-xl bg-muted">
            {post.image && (
              <img src={post.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            )}
          </div>
          <Heading className="mt-4 text-lg leading-snug font-bold underline-offset-4 decoration-2 group-hover:underline">
            {post.title}
          </Heading>
          {post.description && (
            <p className="mt-2 line-clamp-2 leading-relaxed text-muted-foreground">{post.description}</p>
          )}
          <time dateTime={post.date.replace(/\./g, "-")} className="mt-2 block text-sm text-muted-foreground">
            {post.date}
          </time>
        </Link>
      </li>
    ))}
  </ul>
);
