import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { adminConfigured } from "@/lib/admin/session";
import { AdminShell } from "@/components/admin/shell";
import { Setup } from "@/components/admin/setup";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  await connection();
  if (!adminConfigured()) return <Setup />;
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return <AdminShell email={admin.email}>{children}</AdminShell>;
}
