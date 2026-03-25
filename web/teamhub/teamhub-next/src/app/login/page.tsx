import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserById } from "@/data/data";
import { LoginForm } from "@/components/LoginForm";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const user = session ? getUserById(session) : undefined;

  if (user) {
    redirect("/me");
  }

  return (
    <section className="stack">
      <div>
        <h1>Login</h1>
        <p className="muted">
          Use alice / pass123, bob / pass123, or clara / pass123
        </p>
      </div>

      <LoginForm />
    </section>
  );
}
