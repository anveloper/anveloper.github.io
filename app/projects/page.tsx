import type { Metadata } from "next";
import { getAllProjects } from "@/_projects";
import { PageContainer } from "@/components/page-container";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = { title: "Projects", description: "참여한 프로젝트 목록" };

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <PageContainer>
      <ProjectList projects={projects} />
    </PageContainer>
  );
}
