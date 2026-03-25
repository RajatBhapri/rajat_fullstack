import Link from "next/link";
import { articles, projects, team } from "@/data/data.ts";

export default function HomePage() {
  return (
    <section className="stack">
      <div>
        <h1>TeamHub</h1>
        <p className="muted">Read-only team intranet</p>
      </div>

      <div className="grid">
        <article className="card">
          <h2>Projects</h2>
          <p>{projects.length}</p>
        </article>

        <article className="card">
          <h2>Articles</h2>
          <p>{articles.length}</p>
        </article>

        <article className="card">
          <h2>Team Size</h2>
          <p>{team.length}</p>
        </article>
      </div>

      <div className="card">
        <h2>Quick Links</h2>
        <div className="stack">
          <Link href="/projects">Browse projects</Link>
          <Link href="/articles">Read announcements</Link>
          <Link href="/team">Open directory</Link>
          <Link href="/login">Login</Link>
        </div>
      </div>
    </section>
  );
}
