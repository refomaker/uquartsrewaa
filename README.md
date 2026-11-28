# Rewaa | رواء — UQU Arts archive

A bilingual art archive and exhibition site for Rewaa, organized by the Designs & Arts Club at Umm Al-Qura University. The local fallback collection contains 13 portfolio records (`RWA-001` through `RWA-013`), ordered alphabetically by Arabic title. Their active image files are in `public/artworks/rewaa-submitted-photos/`. The collection includes works by عبدالعزيز مبروك فيصل البركاتي (Abdulaziz Mabrouk Faisal Al-Barakati) and ريماس السليماني (Rimas Al-Sulaimani). English titles and briefs are translated from the supplied artist descriptions; years and media remain empty when the source does not provide them.

The repository contains University and club logo assets, but does not record formal authorization to use the University logo. Confirm the required approval before distributing further public materials.

## Local development

Requirements: Node.js 20+ and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. During development, Next.js writes to `.next-dev`; setting `REWAA_PREVIEW=1` uses `.next-preview`. The production build uses Next.js's default `.next` output.

Without Supabase credentials, the public site uses the 13 local portfolio records. Admin features and persistent storage require Supabase setup.

## Project structure

- `src/app/` — App Router pages, route handlers, metadata, sitemap, and robots rules.
- `src/components/` — shared gallery, artwork, navigation, and admin UI.
- `src/lib/` — artwork types and data access, local demo records, filtering, and Supabase helpers.
- `public/artworks/rewaa-submitted-photos/` — local image files referenced by the demo records.
- `public/logos/` — club, Rewaa, and University logo assets.
- `supabase/migrations/` — database schema and policies used by Supabase setup.

## Adding or replacing local demo artwork

Edit `src/lib/demo-artworks.ts` and add a record matching the existing `Artwork` shape. Give each work a unique ID, bilingual fields, its local `image_url`, and a `track` value matching one of `nature-environment`, `nostalgia-memory`, or `heritage`. Add the corresponding image under `public/artworks/rewaa-submitted-photos/` and keep `image_url` in sync. The local fixtures are temporary and can later be replaced by approved exhibition records.

The current database migration and admin API do not store a track value. Database-backed artwork therefore may not have a track until track support is deliberately added to the schema and admin flow; this README does not alter either.

## Supabase setup

1. Create a Supabase project. The free tier may suit initial development; storage and bandwidth usage can incur costs as the archive grows. Review current Supabase pricing before launch.
2. In the SQL editor, apply `supabase/migrations/202610230001_initial_schema.sql`.
3. In Authentication settings, disable public signups after making the first administrator. Create the club administrator through the Supabase Dashboard's **Authentication → Users → Add user** flow.
4. In the SQL editor, authorize that user by ID: `insert into public.admin_users(user_id) values ('AUTH_USER_UUID');`. Do not expose service keys in browser code or commit them.
5. Copy `.env.example` to `.env.local`. Set the Supabase project URL, public anon key, service role key, and production domain once verified. The service role key is server-only. Never paste it into chat.
6. Restart `pnpm dev` and sign in at `/admin/login`. Only IDs in `admin_users` can manage the archive; API handlers verify the signed-in user and allowlist membership before using the server-only service key. Database RLS independently restricts public reads to published artworks.

The migration creates a sequence-backed ID allocator. New IDs are permanent, unique, and are never assigned to another artwork when a record is archived. The first generated ID is `RW-0001`; gaps are acceptable. Do not reset the sequence or recycle IDs. For an additional administrator, create the auth account and insert its UUID in `admin_users` using the Dashboard SQL editor.

## Content and URLs

Local artwork pages use `/rewaa/art/RWA-001`; database records may use IDs such as `/rewaa/art/RW-0042`. The former `/art/[id]` route redirects while preserving artwork IDs and query parameters. The Rewaa story is at `/rewaa`; `/about` redirects there, and the club page remains at `/club`. Add/edit/publish, image uploads (JPG/PNG/WebP up to 10 MB), archive status, preview, and CSV export live in `/admin`. Archive is a status change; records are not deleted. CSV export is unavailable until `PRODUCTION_SITE_URL` is set to the chosen canonical domain. This setting does not prove the domain or DNS is live. Verify deployment and DNS before printing QR codes. Unavailable and invalid artwork IDs get a 404 page.

The public UI includes Arabic/English controls, RTL/LTR switching, responsive styling, keyword search, exhibition-track filtering, and light/dark theme. Artwork and story pages follow the selected language.

## Checks and deployment

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Vitest checks artwork lookup, track filtering, IDs, and local image references. Configure the same environment variables in Vercel (service key only in the server environment), deploy, apply the migration to the production Supabase project, verify the site, then configure DNS for the selected custom domain. No remote database or deployment has been configured from this workspace.

## Troubleshooting

- Public page uses samples: Supabase URL or service role key is absent. Check `.env.local`, then restart Next.js.
- Admin sign-in fails: verify the auth user exists and password login is enabled.
- Signed in but denied: add the user's Auth UUID to `public.admin_users`.
- Upload fails: confirm the migration created the public `artworks` Storage bucket and the image is at most 10 MB in JPG, PNG, or WebP format.
- Magazine export reports a missing production URL: configure `PRODUCTION_SITE_URL` with the approved canonical origin; it is not a DNS check.
