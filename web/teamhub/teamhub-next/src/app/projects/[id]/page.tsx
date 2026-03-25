import { notFound } from "next/navigation";
import { getLeadName, getProjectById } from "@/data/data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <article className="card stack">
      <div>
        <h1>{project.name}</h1>
        <p>
          <span className="badge">{project.status}</span>
        </p>
      </div>

      <p>{project.summary}</p>

      <p>
        <strong>Lead:</strong> {getLeadName(project.leadId)}
      </p>

      <p>
        <strong>Tech Stack:</strong> {project.techStack.join(", ")}
      </p>
    </article>
  );
}
