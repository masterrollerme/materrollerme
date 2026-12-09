import { connection } from "next/server";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { Setup } from "@/components/admin/setup";
import { getAdmin } from "@/lib/admin/auth";
import { adminConfigured } from "@/lib/admin/session";

export const instant = false;

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function Page() {
  await connection();
  if (!adminConfigured()) return <Setup />;
  if (await getAdmin()) redirect("/admin");
  return <LoginForm />;
}
