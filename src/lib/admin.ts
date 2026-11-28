import { userClient } from "@/lib/supabase/user";
import { supabaseServer } from "@/lib/supabase/server";
export async function requireAdmin() {
  const auth = await userClient();
  if (!auth) return { error: "Server is not configured. Add Supabase environment variables." };
  const {
    data: { user },
    error,
  } = await auth.auth.getUser();
  if (error || !user) return { error: "Sign in is required." };
  const db = supabaseServer();
  if (!db) return { error: "Server is not configured." };
  const { data } = await db
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!data) return { error: "This account is not authorized." };
  return { db, user };
}
