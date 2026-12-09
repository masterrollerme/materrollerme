import { readSession } from "@/lib/admin/session";

export async function getAdmin() {
  const session = await readSession();
  if (!session) return null;
  return { email: session.email };
}
