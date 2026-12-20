# learnthai — Thai Tone Snap

A Thai language learning / quiz game. Two playable modes:

- **Thai Tone Snap** (`/game/snap`) — pick a lesson, see a random Thai
  syllable, and guess its tone (mid / low / high / falling / rising).
  Includes a hint (consonant class + vowel length + ending type), a
  tone-rules reference drawer, pronunciation audio, and a running score.
- **Diphthongs Matching Game** (`/game`) — pick a set and match Thai
  symbol cards to pronunciation/IPA cards, with examples, mnemonics and
  audio feedback. A study list view shows the set's items.

The landing page (`/`) links to Thai Tone Snap.

## Documentation

- [Usage guide](docs/usage.md) — how to play both modes.
- [Technical documentation](docs/technical.md) — architecture, data
  model, API, environment variables, deployment, testing.

## Tech stack

T3 stack (create-t3-app), TypeScript throughout:

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, standalone output), React 18 |
| API | tRPC 11 + React Query, Zod input validation, SuperJSON |
| Database | PostgreSQL via Prisma 6 (`prisma/schema.prisma`) |
| UI | Mantine 7, Tailwind CSS 3, Geist font |
| Client state | Zustand (quiz score/selection) |
| Audio | External Thai TTS (`tts.cuddle.bar`) via `Audio` / Howler (`use-sound`) |
| Tests | Vitest |
| Package manager | pnpm 10 (`packageManager` in `package.json`) |

## Quick start

Prerequisites: Node.js, pnpm, and a PostgreSQL database.

```sh
pnpm install
cp .env.example .env   # then set DATABASE_URL in .env
pnpm db:migrate        # apply migrations (prisma migrate deploy)
# or, for a throwaway dev database:
pnpm db:push           # sync schema directly (prisma db push)
node prisma/seed.mjs   # seed lessons/categories/syllables/words (see warning below)
pnpm dev               # http://localhost:3233
```

> **Seed warning:** `prisma/seed.mjs` first deletes all rows in the
> `word`, `category`, `lesson` and `syllable` tables, then re-inserts
> its built-in data (lessons "Tone Basics" and "Consonant Classes").
> Only run it against a database you are happy to reset. It does not
> seed the `set` / `item` / `example` tables used by the matching game;
> those come from the SQL dumps in `prisma/` / `src/data/`.

Note: in development `src/env.js` sets the Next.js base path to
`/absproxy/3233` (production uses no prefix), so dev URLs may need that
prefix depending on how you reach the dev server.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server (Turbopack) on port 3233 |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm preview` | Build, then start |
| `pnpm check` | `next lint` + `tsc --noEmit` |
| `pnpm lint` / `pnpm lint:fix` | ESLint via Next.js |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` / `pnpm test:watch` | Vitest (run once / watch) |
| `pnpm format:check` / `pnpm format:write` | Prettier |
| `pnpm db:migrate` | `prisma migrate deploy` (apply migrations) |
| `pnpm db:generate` | `prisma migrate dev` (create/apply a dev migration — despite the name) |
| `pnpm db:push` | `prisma db push` (sync schema without a migration) |
| `pnpm db:studio` | Prisma Studio |

`postinstall` runs `prisma generate`.

## Docker

```sh
export DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<db>
./dockerbuild.sh       # docker build -t learnthai, DATABASE_URL as build arg
docker run -d --name learnthai -p 8233:8233 -e DATABASE_URL="$DATABASE_URL" learnthai
docker logs -f learnthai
```

The image is a multi-stage `node:18-alpine` build producing a Next.js
standalone server listening on port **8233** (`PORT=8233`). Migrations
are not run by the container; apply them separately (`pnpm db:migrate`)
against the same database. See
[docs/technical.md](docs/technical.md#deployment) for details.

Never commit a real `DATABASE_URL`; `.env` is gitignored and
`.env.example` must stay secret-free.

## Repository notes

- `prisma/` — schema, migrations, seed script, plus local SQL
  backup/restore dumps (data backups, not app code; keep new dumps out
  of git).
- `src/data/` — source data files (`thaiSets.json`, `diphthongs.ts`,
  dumps) used to build the database content.
- `pg2mysql/` — one-off Postgres-to-MySQL migration helper, not part of
  the app.
