import type { Metadata } from "next";
import { getAllPosts, POSTS_PER_PAGE } from "@/_posts";
import { PostItems } from "@/app/posts/post-items";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";

export const metadata: Metadata = { title: "Posts", description: "기술 블로그 포스트" };

export default async function PostsPage() {
  const posts = await getAllPosts();
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const paged = posts.slice(0, POSTS_PER_PAGE);

  return (
    <PageContainer width="wide">
      <PageHeader title="Posts" koTitle="글" description="기술 블로그 포스트" />

      <PostItems posts={paged} />
      <Pagination currentPage={1} totalPages={totalPages} basePath="/posts" />
    </PageContainer>
  );
}
