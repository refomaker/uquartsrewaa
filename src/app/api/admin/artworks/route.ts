import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
const fields = z.object({
  title_ar: z.string().trim().min(1).max(180),
  title_en: z.string().trim().min(1).max(180),
  artist_ar: z.string().trim().min(1).max(180),
  artist_en: z.string().trim().min(1).max(180),
  description_ar: z.string().max(10000).default(""),
  description_en: z.string().max(10000).default(""),
  image_url: z
    .string()
    .url()
    .refine((value) => new URL(value).protocol === "https:"),
  thumbnail_url: z
    .string()
    .url()
    .refine((value) => new URL(value).protocol === "https:")
    .nullable()
    .optional(),
  category: z.string().trim().min(1).max(100),
  medium: z.string().trim().min(1).max(100),
  year: z
    .union([z.number().int().min(1000).max(9999), z.string().regex(/^\d{4}$/)])
    .nullable()
    .optional(),
  dimensions: z.string().max(100).nullable().optional(),
  keywords_ar: z.array(z.string().max(80)).default([]),
  keywords_en: z.array(z.string().max(80)).default([]),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});
const responseError = (error: string, status = 400) => NextResponse.json({ error }, { status });
export async function GET() {
  const auth = await requireAdmin();
  if ("error" in auth) return responseError(auth.error ?? "Sign in required.", 401);
  const { data, error } = await auth.db.from("artworks").select("*").order("id");
  return error ? responseError(error.message, 500) : NextResponse.json(data);
}
export async function POST(req: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) return responseError(auth.error ?? "Sign in required.", 401);
  const input = await req.json().catch(() => null);
  const parsed = fields.safeParse(input);
  if (!parsed.success) return responseError(parsed.error.issues[0]?.message ?? "Invalid record");
  const d = parsed.data;
  const { data, error } = await auth.db
    .from("artworks")
    .insert({ ...d, year: d.year ? Number(d.year) : null, dimensions: d.dimensions || null })
    .select()
    .single();
  return error ? responseError(error.message, 500) : NextResponse.json(data, { status: 201 });
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) return responseError(auth.error ?? "Sign in required.", 401);
  const input = await req.json().catch(() => null);
  if (!input || typeof input.id !== "string" || !/^(?:RW-\d{4,}|RWA-\d{3,})$/.test(input.id))
    return responseError("Valid artwork ID is required.");
  const { id, ...rest } = input;
  const patch = { ...rest };
  if (patch.year === "") patch.year = null;
  if (typeof patch.year === "string") patch.year = Number(patch.year);
  for (const k of ["keywords_ar", "keywords_en"])
    if (typeof patch[k] === "string")
      patch[k] = patch[k]
        .split(",")
        .map((v: string) => v.trim())
        .filter(Boolean);
  const parsed = fields.partial().safeParse(patch);
  if (!parsed.success) return responseError(parsed.error.issues[0]?.message ?? "Invalid record");
  const { data, error } = await auth.db
    .from("artworks")
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .maybeSingle();
  return error
    ? responseError(error.message, 500)
    : data
      ? NextResponse.json(data)
      : responseError("Artwork not found.", 404);
}
