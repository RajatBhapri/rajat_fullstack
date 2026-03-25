import { team } from "@/data/data";

export default function TeamPage() {
  return (
    <section className="stack">
      <div>
        <h1>Team Directory</h1>
        <p className="muted">Browse colleagues and departments</p>
      </div>

      <div className="grid">
        {team.map((member) => (
          <article key={member.id} className="card">
            <h2>{member.name}</h2>
            <p>
              <strong>Role:</strong> {member.role}
            </p>
            <p>
              <strong>Department:</strong> {member.department}
            </p>
            <p>
              <strong>Email:</strong> {member.email}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
