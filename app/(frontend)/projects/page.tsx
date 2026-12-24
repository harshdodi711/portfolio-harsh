import ProjectsView from "@/modules/projects/ProjectsView";
import { getProjects } from "@/lib/cms";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return <ProjectsView projects={projects} />;
}
