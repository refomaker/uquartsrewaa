"use client";
import { useMemo, useState } from "react";
import type { Artwork } from "@/lib/types";
const fresh = {
  title_ar: "",
  title_en: "",
  artist_ar: "",
  artist_en: "",
  description_ar: "",
  description_en: "",
  image_url: "",
  category: "",
  medium: "",
  year: "",
  dimensions: "",
  keywords_ar: "",
  keywords_en: "",
  status: "draft",
};
export function AdminPanel({ initial, email }: { initial: Artwork[]; email: string }) {
  const [items, setItems] = useState(initial),
    [selected, setSelected] = useState<Artwork | null>(null),
    [editing, setEditing] = useState(false),
    [form, setForm] = useState<Record<string, string>>({ ...fresh }),
    [search, setSearch] = useState(""),
    [busy, setBusy] = useState(false),
    [msg, setMsg] = useState("");
  const filtered = useMemo(
    () =>
      items.filter((x) =>
        `${x.id} ${x.title_ar} ${x.title_en} ${x.artist_ar} ${x.artist_en}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [items, search],
  );
  function edit(a?: Artwork) {
    setSelected(a ?? null);
    setEditing(true);
    setForm(
      a
        ? ({
            ...a,
            year: a.year ? String(a.year) : "",
            keywords_ar: a.keywords_ar.join(", "),
            keywords_en: a.keywords_en.join(", "),
            dimensions: a.dimensions ?? "",
          } as unknown as Record<string, string>)
        : { ...fresh },
    );
    setMsg("");
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      const r = await fetch("/api/admin/artworks", {
        method: selected ? "PATCH" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, ...(selected ? { id: selected.id } : {}) }),
      });
      const body = await r.json();
      if (!r.ok) throw new Error(body.error);
      setItems(await (await fetch("/api/admin/artworks")).json());
      setEditing(false);
      setSelected(null);
      setMsg("Record saved.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }
  async function status(a: Artwork, next: string) {
    const r = await fetch("/api/admin/artworks", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: a.id, status: next }),
    });
    if (r.ok) setItems(await (await fetch("/api/admin/artworks")).json());
    else setMsg((await r.json()).error);
  }
  async function upload(file?: File) {
    if (!file) return;
    const data = new FormData();
    data.set("image", file);
    setBusy(true);
    try {
      const r = await fetch("/api/admin/upload", { method: "POST", body: data }),
        b = await r.json();
      if (!r.ok) throw new Error(b.error);
      setForm((f) => ({ ...f, image_url: b.url }));
      setMsg("Image uploaded.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="site admin-shell" dir="ltr">
      <header className="admin-top">
        <div>
          <span className="eyebrow">UQU ARTS · REWAA CMS</span>
          <h1>Artwork archive</h1>
        </div>
        <div className="admin-user">
          {email}
          <form action="/api/auth/signout" method="post">
            <button className="secondary">Sign out</button>
          </form>
        </div>
      </header>
      <section className="admin-toolbar">
        <input
          placeholder="Search title, artist, ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <a className="admin-button secondary" href="/api/admin/export">
          Export CSV
        </a>
        <button className="admin-button" onClick={() => edit()}>
          + Add artwork
        </button>
      </section>
      {msg && (
        <p role="status" className="admin-message">
          {msg}
        </p>
      )}
      <div className="admin-table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title / Artist</th>
              <th>Category · medium</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>
                  {a.title_en}
                  <small>{a.artist_en}</small>
                </td>
                <td>
                  {a.category}
                  <small>{a.medium}</small>
                </td>
                <td>
                  <span className={`status status-${a.status}`}>{a.status}</span>
                </td>
                <td>
                  <button onClick={() => edit(a)}>Edit</button>
                  {a.status === "published" ? (
                    <button onClick={() => status(a, "draft")}>Unpublish</button>
                  ) : (
                    <button onClick={() => status(a, "published")}>Publish</button>
                  )}
                  <a href={`/admin/preview/${a.id}`} target="_blank">
                    Preview
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing ? (
        <div className="editor-overlay">
          <form className="editor" onSubmit={save}>
            <div className="editor-heading">
              <div>
                <span className="eyebrow">{selected ? `EDIT ${selected.id}` : "NEW ARTWORK"}</span>
                <h2>{selected ? "Edit artwork" : "Add artwork"}</h2>
              </div>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setEditing(false);
                  setSelected(null);
                  setForm({ ...fresh });
                  setMsg("");
                }}
              >
                Close
              </button>
            </div>
            <div className="editor-grid">
              {[
                ["title_ar", "Arabic title"],
                ["title_en", "English title"],
                ["artist_ar", "Artist (Arabic)"],
                ["artist_en", "Artist (English)"],
                ["category", "Category"],
                ["medium", "Medium"],
                ["year", "Year"],
                ["dimensions", "Dimensions"],
                ["keywords_ar", "Arabic keywords (comma separated)"],
                ["keywords_en", "English keywords (comma separated)"],
                ["image_url", "Image URL"],
                ["description_ar", "Description (Arabic)"],
                ["description_en", "Description (English)"],
              ].map(([key, label]) => (
                <label key={key} className={key.startsWith("description") ? "wide" : ""}>
                  {label}
                  {key === "image_url" ? (
                    <>
                      <input
                        value={form[key] ?? ""}
                        required
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => upload(e.target.files?.[0])}
                      />
                    </>
                  ) : key.startsWith("description") ? (
                    <textarea
                      value={form[key] ?? ""}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    />
                  ) : (
                    <input
                      value={form[key] ?? ""}
                      required={!["year", "dimensions", "keywords_ar", "keywords_en"].includes(key)}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    />
                  )}
                </label>
              ))}
              <label>
                Status
                <select
                  value={form.status ?? "draft"}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>
            </div>
            <button disabled={busy}>{busy ? "Saving…" : "Save record"}</button>
          </form>
        </div>
      ) : null}
    </main>
  );
}
