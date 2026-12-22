import type { Metadata } from "next";
import { getAllProjects } from "@/_projects";
import { PageContainer } from "@/components/page-container";
import { PageHeader } from "@/components/page-header";
import { ProjectList } from "@/components/project-list";
import { Skin } from "@/components/skin";
import { ProjectGroups } from "@/components/tiles/project-groups";
import { toProjectTile } from "@/lib/project-tiles";

export const metadata: Metadata = { title: "Projects", description: "참여한 프로젝트 목록" };

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <PageContainer width="wide">
      <Skin
        tiles={
          <>
            <PageHeader title="프로젝트" className="mb-6 md:mb-6" />
            <ProjectGroups tiles={projects.map(toProjectTile)} />
          </>
        }
        classic={<ProjectList projects={projects} />}
      />
    </PageContainer>
  );
}
