import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { demoEnabled } from "@/lib/demo";
import AuthScene from "./AuthScene";

export default async function AuthLayout({ children }) {
  // A real session lookup (not proxy's cookie peek), so a stale cookie can't cause a redirect loop.
  if (await getSession()) redirect("/dashboard");

  return <AuthScene showDemo={demoEnabled()}>{children}</AuthScene>;
}
