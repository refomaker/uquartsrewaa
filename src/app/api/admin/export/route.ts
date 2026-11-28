import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { artworkCsv } from "@/lib/csv";
export async function GET() {
  const auth = await requireAdmin();
  if ("error" in auth)
    return NextResponse.json({ error: auth.error ?? "Sign in required." }, { status: 401 });
  const base = process.env.PRODUCTION_SITE_URL;
  if (!base)
    return NextResponse.json(
      {
        error:
          "Set PRODUCTION_SITE_URL to the verified production domain before exporting magazine URLs.",
      },
      { status: 503 },
    );
  const { data, error } = await auth.db
    .from("artworks")
    .select("id,title_ar,title_en,status")
    .order("id");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return new NextResponse(`\uFEFF${artworkCsv(data ?? [], base)}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rewaa-artworks.csv"',
      "Cache-Control": "no-store",
    },
  });
}
