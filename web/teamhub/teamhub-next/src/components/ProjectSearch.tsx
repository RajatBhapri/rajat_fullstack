"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/data.ts";

type ProjectSearchProps = {
  projects: Array<Project & { leadName: string }>;
};

export function ProjectSearch({ projects }: ProjectSearchProps) {
  console.log("rendered in browser");

  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return projects;

    return projects.filter((project) => {
      return (
        project.name.toLowerCase().includes(value) ||
        project.status.toLowerCase().includes(value) ||
        project.leadName.toLowerCase().includes(value) ||
        project.techStack.some((item) => item.toLowerCase().includes(value))
      );
    });
  }, [projects, query]);

  return (
    <section className="stack">
      <input
        placeholder="Search by name, status, lead, tech..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <div className="grid">
        {filtered.map((project) => (
          <article key={project.id} className="card">
            <h2>
              <Link href={`/projects/${project.id}`}>{project.name}</Link>
            </h2>
            <p>
              <span className="badge">{project.status}</span>
            </p>
            <p>
              <strong>Lead:</strong> {project.leadName}
            </p>
            <p>
              <strong>Tech:</strong> {project.techStack.join(", ")}
            </p>
            <p>{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
