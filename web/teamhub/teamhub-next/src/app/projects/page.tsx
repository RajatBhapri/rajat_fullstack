import { getLeadName, projects } from "@/data/data";
import { ProjectSearch } from "@/components/ProjectSearch";

export default function ProjectsPage() {
  console.log("rendered on server");

  const projectData = projects.map((project) => ({
    ...project,
    leadName: getLeadName(project.leadId),
  }));

  return (
    <section className="stack">
      <div>
        <h1>Projects</h1>
        <p className="muted">Server-rendered list with client-side filtering</p>
      </div>

      <ProjectSearch projects={projectData} />
    </section>
  );
}
