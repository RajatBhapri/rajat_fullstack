import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getProjectsForUser, getUserById } from "@/data/data";

export default async function MePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const user = session ? getUserById(session) : undefined;

  if (!user) {
    redirect("/login");
  }

  const myProjects = getProjectsForUser(user.id);

  return (
    <section className="stack">
      <article className="card stack">
        <h1>{user.name}</h1>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
        <p>
          <strong>Department:</strong> {user.department}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </article>

      <section className="stack">
        <h2>My Projects</h2>

        <div className="grid">
          {myProjects.map((project) => (
            <article key={project.id} className="card">
              <h3>{project.name}</h3>
              <p>
                <span className="badge">{project.status}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <form action="/api/auth/logout" method="post">
        <button type="submit">Logout</button>
      </form>
    </section>
  );
}
