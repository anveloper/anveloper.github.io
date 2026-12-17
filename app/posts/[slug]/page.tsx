import { getAllPosts, getPostBySlug } from "@/_posts";
import { PostItems } from "@/app/posts/post-items";
import { GiscusComments } from "@/components/giscus-comments";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { TableOfContents } from "@/components/table-of-contents";
import { Badge } from "@/components/ui/badge";
import { mdxComponents } from "@/lib/mdx-components";
import { mdxOptions } from "@/lib/mdx-options";
import { extractToc } from "@/lib/toc";
import { NotFoundView } from "@/components/not-found-view";
import { PostNavigation } from "@/components/post-navigation";
import { RecentPosts } from "@/components/recent-posts";
import { ArrowLeft, FileText } from "lucide-react";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";

const PAGE_SIZE = 10;

// 본문 첫 줄의 `# 제목` 은 헤더 h1 과 겹친다 (h1 중복)
const stripTitle = (content: string) => content.replace(/^\s*# [^\n]*\n/, "");

// 첫 섹션 이미지를 공유 카드로, 없으면 사이트 기본 OG
const firstImage = (content: string) => content.match(/\/images\/posts\/[^\s)"']+\.webp/)?.[0] ?? "/og.png";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  return [
    ...posts.map((p) => ({ slug: p.slug })),
    ...Array.from({ length: totalPages - 1 }, (_, i) => ({ slug: String(i + 2) })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  if (/^\d+$/.test(slug)) {
    return { title: `Posts - ${slug}페이지` };
  }

  const post = await getPostBySlug(slug);
  if (!post) return {};

  const { title, description, tags } = post.frontmatter;
  const image = firstImage(post.content);

  return {
    title,
    description,
    keywords: tags as string[] | undefined,
    openGraph: {
      title,
      description,
      type: "article",
      url: `/posts/${slug}/`,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (/^\d+$/.test(slug)) {
    const page = Number(slug);
    const posts = await getAllPosts();
    const totalPages = Math.ceil(posts.length / PAGE_SIZE);

    if (page < 2 || page > totalPages) {
      return (
        <NotFoundView
          icon={FileText}
          title="포스트를 찾을 수 없습니다"
          description="요청하신 페이지가 존재하지 않습니다."
          href="/posts"
          linkLabel="포스트 목록으로 돌아가기"
        />
      );
    }

    const paged = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
      <PageContainer>
        <PageHeader title="Posts" sheetTitle="글" description="기술 블로그 포스트" />

        <PostItems posts={paged} />
        <Pagination currentPage={page} totalPages={totalPages} basePath="/posts" />
      </PageContainer>
    );
  }

  const [post, posts] = await Promise.all([getPostBySlug(slug), getAllPosts()]);

  if (!post) {
    return (
      <NotFoundView
        icon={FileText}
        title="포스트를 찾을 수 없습니다"
        description="요청하신 포스트가 존재하지 않거나 삭제되었습니다."
        href="/posts"
        linkLabel="포스트 목록으로 돌아가기"
      />
    );
  }

  const content = stripTitle(post.content);
  const tocItems = extractToc(content);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    image: `https://anveloper.dev${firstImage(post.content)}`,
    url: `https://anveloper.dev/posts/${slug}/`,
    author: { "@type": "Person", name: "안성진", url: "https://anveloper.dev/" },
  };

  return (
    <PageContainer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <TableOfContents items={tocItems} />
      <Link
        href="/posts"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>포스트 목록으로 돌아가기</span>
      </Link>

      <header className="border-b border-border pb-6 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">{post.frontmatter.title}</h1>

        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="text-sm text-muted-foreground">{post.frontmatter.date}</span>
        </div>

        {post.frontmatter.tags && (
          <div className="flex flex-wrap gap-2">
            {(post.frontmatter.tags as string[]).map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </header>

      <article className="prose prose-neutral dark:prose-invert max-w-none">
        <MDXRemote source={content} components={mdxComponents} options={mdxOptions} />
      </article>

      {(() => {
        const idx = posts.findIndex((p) => p.slug === slug);
        const recent = posts
          .filter((p) => p.slug !== slug)
          .slice(0, 5)
          .map((p) => ({ slug: p.slug, title: p.frontmatter.title as string, date: p.frontmatter.date as string }));
        const prev = posts[idx + 1] ?? null;
        const next = posts[idx - 1] ?? null;
        return (
          <>
            <RecentPosts items={recent} basePath="/posts" />
            <PostNavigation
              prev={prev ? { slug: prev.slug, title: prev.frontmatter.title as string } : null}
              next={next ? { slug: next.slug, title: next.frontmatter.title as string } : null}
              basePath="/posts"
            />
          </>
        );
      })()}

      <GiscusComments />
    </PageContainer>
  );
}
