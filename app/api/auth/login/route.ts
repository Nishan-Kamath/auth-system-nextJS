import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return new Response("User not found", { status: 404 });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return new Response("Invalid password", { status: 401 });

  return new Response("Login success");
}