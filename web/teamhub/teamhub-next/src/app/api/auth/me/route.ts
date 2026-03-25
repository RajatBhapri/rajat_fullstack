import { getProjectsForUser, getUserById } from "@/data/data";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  const user = session ? getUserById(session) : undefined;

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    id: user.id,
    name: user.name,
    role: user.role,
    department: user.department,
    email: user.email,
    projects: getProjectsForUser(user.id),
  });
}
