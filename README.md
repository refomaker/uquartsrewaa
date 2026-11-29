# Rewaa | UQU Arts

Rewaa is a bilingual (Arabic/English) archive website for an event organized by the Designs & Arts Club at Umm Al-Qura University. 

## Requirements and run

Requires Node.js 20+ and pnpm.

```sh
pnpm install
pnpm dev
```

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm format
```

## Project structure

- `src/app/` — pages and route handlers.
- `src/components/` — shared interface components.
- `src/lib/` — data, types, and utilities.
- `public/` — images and other static assets.
- `supabase/` — database migrations.

## Adding an artwork

Edit `src/lib/demo-artworks.ts`, add the image under `public/artworks/rewaa-submitted-photos/`, and set a valid track: `nature-environment`, `nostalgia-memory`, or `heritage`.

## Supabase and admin

Copy `.env.example` to `.env.local`, configure Supabase, apply the migration in `supabase/migrations/`, and create an authorized admin user. Keep the service role key server-side.
