export type ProjectStatus = "active" | "planning" | "paused";

export type Project = {
  id: string;
  name: string;
  status: ProjectStatus;
  leadId: string;
  techStack: string[];
  summary: string;
};

export type Article = {
  id: string;
  title: string;
  authorId: string;
  date: string;
  body: string;
};

export type TeamMember = {
  id: string;
  username: string;
  password: string;
  name: string;
  role: string;
  department: string;
  email: string;
  projectIds: string[];
};

export const team: TeamMember[] = [
  {
    id: "u1",
    username: "alice",
    password: "pass123",
    name: "Alice Johnson",
    role: "Engineering Manager",
    department: "Platform",
    email: "alice@teamhub.local",
    projectIds: ["p1", "p2"],
  },
  {
    id: "u2",
    username: "bob",
    password: "pass123",
    name: "Bob Singh",
    role: "Frontend Engineer",
    department: "Web",
    email: "bob@teamhub.local",
    projectIds: ["p1", "p3"],
  },
  {
    id: "u3",
    username: "clara",
    password: "pass123",
    name: "Clara Mehta",
    role: "Backend Engineer",
    department: "Core Services",
    email: "clara@teamhub.local",
    projectIds: ["p2"],
  },
];

export const projects: Project[] = [
  {
    id: "p1",
    name: "Inventory Redesign",
    status: "active",
    leadId: "u1",
    techStack: ["Next.js", "TypeScript", "Node.js"],
    summary:
      "Redesigning the internal inventory dashboard for faster daily operations.",
  },
  {
    id: "p2",
    name: "Analytics Migration",
    status: "planning",
    leadId: "u3",
    techStack: ["Express", "PostgreSQL", "Docker"],
    summary:
      "Migrating reporting services to a more maintainable analytics pipeline.",
  },
  {
    id: "p3",
    name: "Design System Refresh",
    status: "paused",
    leadId: "u2",
    techStack: ["React", "Storybook", "CSS"],
    summary:
      "Refreshing shared UI components and improving consistency across products.",
  },
];

export const articles: Article[] = [
  {
    id: "a1",
    title: "Q2 Engineering Kickoff",
    authorId: "u1",
    date: "2026-03-01",
    body: "This quarter we are focusing on reliability, platform simplification, and UI consistency across internal products.",
  },
  {
    id: "a2",
    title: "Design Review Process Update",
    authorId: "u2",
    date: "2026-03-08",
    body: "All feature work now requires an async design review before implementation begins to reduce rework later.",
  },
  {
    id: "a3",
    title: "Service Ownership Rotation",
    authorId: "u3",
    date: "2026-03-15",
    body: "The service ownership rotation has been updated. Please review the new responsibilities before Friday.",
  },
];

export function getLeadName(leadId: string): string {
  return team.find((member) => member.id === leadId)?.name ?? "Unknown";
}

export function getAuthorName(authorId: string): string {
  return team.find((member) => member.id === authorId)?.name ?? "Unknown";
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function getUserById(id: string): TeamMember | undefined {
  return team.find((member) => member.id === id);
}

export function getUserByCredentials(
  username: string,
  password: string,
): TeamMember | undefined {
  return team.find(
    (member) =>
      member.username === username.trim() &&
      member.password === password.trim(),
  );
}

export function getProjectsForUser(userId: string): Project[] {
  const member = getUserById(userId);
  if (!member) return [];
  return projects.filter((project) => member.projectIds.includes(project.id));
}
