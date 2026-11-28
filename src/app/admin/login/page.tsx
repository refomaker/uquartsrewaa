"use client";
import { useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/browser";
export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "/admin";
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="site admin-shell" dir="ltr">
      <div className="admin-card">
        <Link className="admin-back" href="/">
          ← Rewaa archive
        </Link>
        <span className="eyebrow">UQU ARTS · TEAM ACCESS</span>
        <h1>Admin sign in</h1>
        <p>For authorized Designs & Arts Club team members.</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}
          <button disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
        </form>
        <small>Supabase credentials must be configured to enable administrator access.</small>
      </div>
    </main>
  );
}
