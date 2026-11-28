import Link from "next/link";
import { redirect } from "next/navigation";
import { userClient } from "@/lib/supabase/user";
import { supabaseServer } from "@/lib/supabase/server";
import { AdminPanel } from "@/components/AdminPanel";
export const dynamic = "force-dynamic";
export default async function Admin() {
  const auth = await userClient();
  if (!auth) redirect("/admin/login");
  const {
    data: { user },
  } = await auth.auth.getUser();
  if (!user) redirect("/admin/login");
  const db = supabaseServer();
  if (!db) redirect("/admin/login");
  const { data: admin } = await db
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!admin)
    return (
      <main className="site admin-shell" dir="ltr">
        <div className="admin-card">
          <span className="eyebrow">ACCESS DENIED</span>
          <h1>Not an authorized admin</h1>
          <p>
            Your account signed in, but a project owner has not added it to the admin allowlist yet.
          </p>
          <form action="/api/auth/signout" method="post">
            <button>Sign out</button>
          </form>
          <Link href="/">Return to public archive</Link>
        </div>
      </main>
    );
  const { data: artworks } = await db.from("artworks").select("*").order("id");
  return <AdminPanel initial={artworks ?? []} email={user.email ?? ""} />;
}
