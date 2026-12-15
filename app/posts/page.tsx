import type { Metadata } from "next";
import { getAllPosts } from "@/_posts";
import { PostItems } from "@/app/posts/post-items";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";

export const metadata: Metadata = { title: "Posts", description: "기술 블로그 포스트" };

const PAGE_SIZE = 10;

export default async function PostsPage() {
  const posts = await getAllPosts();
  const totalPages = Math.ceil(posts.length / PAGE_SIZE);
  const paged = posts.slice(0, PAGE_SIZE);

  return (
    <PageContainer>
      <PageHeader title="Posts" sheetTitle="글" description="기술 블로그 포스트" />

      <PostItems posts={paged} />
      <Pagination currentPage={1} totalPages={totalPages} basePath="/posts" />
    </PageContainer>
  );
}
