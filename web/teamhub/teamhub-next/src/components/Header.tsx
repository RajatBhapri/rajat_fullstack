import Link from "next/link";
import { cookies } from "next/headers";
import { getUserById } from "@/data/data.ts";

export async function Header() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const user = session ? getUserById(session) : undefined;

  return (
    <header className="header">
      <div className="header-inner">
        <nav>
          <Link href="/">Home</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/team">Team</Link>
          {user ? (
            <Link href="/me">My Profile</Link>
          ) : (
            <Link href="/login">Login</Link>
          )}
        </nav>

        <div className="muted">
          {user ? `Signed in as ${user.name}` : "Logged out"}
        </div>
      </div>
    </header>
  );
}
