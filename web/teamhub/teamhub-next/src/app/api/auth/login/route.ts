import { getUserByCredentials } from "@/data/data";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    username?: string;
    password?: string;
  };

  const user = getUserByCredentials(body.username ?? "", body.password ?? "");

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set("session", user.id, {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
  });

  return response;
}
