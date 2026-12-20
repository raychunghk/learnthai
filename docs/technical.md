# Technical documentation

## Architecture

Single Next.js 15 App Router application (T3 stack). Pages are client
components; all data access goes through tRPC procedures backed by
Prisma/PostgreSQL. There is no authentication — every procedure is a
`publicProcedure`, and quiz score lives only in client state.

```
Browser
  ├─ /               landing page (src/app/page.tsx)
  ├─ /game/snap      Tone Snap quiz (src/app/game/snap/page.tsx)
  └─ /game           matching game (src/app/game/page.tsx)
        │  tRPC + React Query (src/trpc/react.tsx)
        ▼
  /api/trpc          src/app/api/trpc/ route handler
        ▼
  appRouter          src/server/api/root.ts
    ├─ thai          src/server/api/routers/thai.ts
    └─ quiz          src/server/api/routers/quiz.ts
        │  Prisma Client singleton (src/server/db.ts)
        ▼
  PostgreSQL         prisma/schema.prisma
```

Audio is not served by the app: pronunciation MP3s are fetched by the
browser from `https://tts.cuddle.bar/<word>.mp3?lang=th` (plain
`Audio` in the game pages; `usePronunciationSound` hook wraps
Howler/`use-sound`).

## Directory structure

```
src/
  app/
    page.tsx                 landing page
    layout.tsx               root layout (Mantine + tRPC providers, Geist)
    _components/             providers.tsx, theme.ts, ToneRulesDrawerContent.tsx
    game/page.tsx            matching game + study mode
    game/snap/page.tsx       Tone Snap quiz
    game/game.module.css
    hooks/usePronunciationSound.ts
    api/trpc/                tRPC route handler
    test.tsx, test/          debug pages (not part of the games)
  server/
    api/root.ts              appRouter (thai + quiz)
    api/trpc.ts              tRPC init, context ({ db })
    api/routers/thai.ts      set/item queries for matching game
    api/routers/quiz.ts      lesson/syllable queries for Tone Snap
    api/routers/__tests__/   Vitest tests (see Testing — currently stale)
    db.ts                    Prisma Client singleton
  trpc/                      client setup (react.tsx, server.ts, query-client.ts, transformer.js)
  stores/quizStore.ts        Zustand store: score, selection, hint, fetch trigger
  types/quiz.ts              Syllable / Item / QuizItem types
  data/                      source datasets (thaiSets.json, diphthongs.ts/.mjs, dumps, rearrange.py)
  styles/                    global CSS
  env.js                     env validation (@t3-oss/env-nextjs + Zod)
prisma/
  schema.prisma              data model (below)
  migrations/                5 migrations, 2025-03-27 → 2025-04-06
  seed.mjs                   seeds lesson/category/syllable/word (destructive, see README)
  *.sql                      local backup/restore/fix dumps (not app code)
public/                      favicon + tone-mark SVGs (maiek, maithor, maidree, maijatdtawaa)
pg2mysql/                    one-off Postgres→MySQL helper, not part of the app
Dockerfile, dockerbuild.sh   production image (port 8233)
next.config.js               standalone output; basePath/assetPrefix from env
```

## Data model

PostgreSQL, defined in `prisma/schema.prisma`. Two content groups plus
unused progress tracking:

**Tone Snap content**

| Model (table) | Purpose / key fields |
| --- | --- |
| `lesson` | `id`, unique `name`, `description`; has many `category` |
| `category` | `id`, `name`, `lessonId` → lesson; has many `syllable` |
| `syllable` | `symbol`, `initialConsonant`, `consonantClass` (mid/high/low), `vowel`, `vowelLength` (short/long), `ending`, `endingType` (live/dead), `tone` (mid/low/high/falling/rising), optional `audioUrl`, `meaning`, `mnemonic`, `emoji`, `categoryId`, `wordId` |
| `word` | `symbol`, `meaning`; has many `syllable` (a syllable may belong to a word) |

**Matching-game content**

| Model (table) | Purpose / key fields |
| --- | --- |
| `Set` (`set`) | `label`, `category`, `description`, `difficulty`, `toneFocus[]`; has many `Item` |
| `Item` (`item`) | `setId`, `symbol`, `pronunciation`, `meaning`, `mnemonic`, `ipa`, `tone`, optional `emoji`, `audioUrl`, `consonantClass`, `vowelLength`, `frequency`, `tags[]`, `syllableType` |
| `Example` (`example`) | `itemId`, `thai`, `translation`, optional `emoji`, `audioUrl`, `tone` |

**Defined but not used by any router or page** (no writes anywhere in
`src/`): `User`, `Progress`, `QuizSession`, `QuizAnswer`, and the
`@@ignore`d legacy `tbl_user`. Scores/progress are therefore not
persisted; wiring these up is future work.

## API (tRPC)

All procedures are public queries (no mutations, no auth). Client calls
them as `api.<router>.<procedure>.useQuery(...)`.

### `quiz` router (`src/server/api/routers/quiz.ts`)

| Procedure | Input | Returns |
| --- | --- | --- |
| `getAllLessons` | — | All lessons (`id`, `name`, `description`) |
| `getRandomItemByLesson` | `{ lesson_id: number }` | One random syllable in the lesson (`id`, `symbol`, `tone`, `consonantClass`, `vowelLength`, `endingType`, `word.symbol`); throws `No syllables in this lesson` if empty. Used by `/game/snap` |
| `getRule1To3Item` | — | One random syllable whose symbol contains none of the tone marks ่ ้ ๊ ๋ (same field selection); throws if none. Not currently called by any page |

Random selection is `count` + `findMany({ take: 1, skip: random })`.

### `thai` router (`src/server/api/routers/thai.ts`)

| Procedure | Input | Returns |
| --- | --- | --- |
| `getAllSets` | — | All sets with items and each item's examples. Used by `/game` |
| `getSet` | `number` (set id) | One set with items + examples, or `null`. Not currently called by any page |

## Environment variables

Validated in `src/env.js` (`SKIP_ENV_VALIDATION=1` bypasses, used in
the Docker build). Names only — never commit real values.

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string for Prisma. The only variable in `.env.example` |
| `NODE_ENV` | No | `development` (default) / `test` / `production` |
| `NEXT_PUBLIC_BASE_PREFIX` | No | Declared with default `""`, but `runtimeEnv` currently overrides it: `""` in production, `/absproxy/3233` otherwise. Feeds Next.js `basePath` and `assetPrefix` in `next.config.js`, so dev routes live under that prefix |
| `SKIP_ENV_VALIDATION` | No | Set to skip env validation (Docker build) |
| `PORT` | No | Set to `8233` in the Docker runner image |

## Database setup and migrations

```sh
cp .env.example .env        # set DATABASE_URL
pnpm db:migrate             # prisma migrate deploy — apply committed migrations
pnpm db:generate            # prisma migrate dev — create a new migration in dev
pnpm db:push                # prisma db push — sync schema without a migration (dev only)
pnpm db:studio              # inspect data
node prisma/seed.mjs        # seed Tone Snap content (DELETES word/category/lesson/syllable rows first)
```

- Migrations live in `prisma/migrations/` (latest:
  `20250406114941_add_tone_mark_to_syllable`).
- `seed.mjs` inserts lessons "Tone Basics" and "Consonant Classes",
  categories 45–49, and their syllables/words. There is no
  `prisma.seed` config or `db:seed` script; run the file directly.
- Matching-game content (`set`/`item`/`example`) is **not** seeded by
  `seed.mjs`; it exists in the SQL dumps under `prisma/` and
  `src/data/` (e.g. `thai_game_dump.sql`, `thaiSets.json`). Restoring
  one of those is currently the way to populate it.
- `postinstall` runs `prisma generate`; the client targets `native`
  and `linux-musl-openssl-3.0.x` (for the Alpine Docker image).

## Deployment

Docker, standalone Next.js server on port **8233** (dev server: 3233).

```sh
export DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<db>
./dockerbuild.sh
docker run -d --name learnthai -p 8233:8233 -e DATABASE_URL="$DATABASE_URL" learnthai
```

- `dockerbuild.sh` runs `docker build -t learnthai` with
  `DATABASE_URL` passed as a build arg (read from the environment;
  do not hard-code it). The builder also accepts a
  `NEXT_PUBLIC_BASE_PREFIX` build arg.
- `Dockerfile` is multi-stage (`node:18-alpine`): deps
  (`pnpm install --frozen-lockfile`) → builder (`prisma generate`,
  verifies the musl query-engine binary exists, `SKIP_ENV_VALIDATION=1
  pnpm run build`) → runner (standalone output + static assets +
  Prisma client, `NODE_ENV=production`, `PORT=8233`,
  `CMD ["node", "server.js"]`).
- The container does **not** run migrations or seeding; the database
  must already exist and be migrated/seeded, and be reachable from the
  container at the `DATABASE_URL` host.
- Passing `DATABASE_URL` as a build arg bakes it into image metadata;
  prefer supplying it only at `docker run` time if the build does not
  need it.

## Testing

```sh
pnpm test          # vitest run
pnpm test:watch    # vitest
pnpm check         # next lint + tsc --noEmit
```

The only test file is `src/server/api/routers/__tests__/quiz.test.ts`,
and it is **stale**: it mocks `db.item` and calls
`caller.quiz.getRandomItem()`, a procedure that no longer exists (the
router now exposes `getRule1To3Item`, `getRandomItemByLesson`,
`getAllLessons` over `db.syllable`). Expect `pnpm test` to fail until
the test is updated to the current router; treat a green run as
unverified. There are no component/e2e tests.

## Known limitations

- No authentication; all tRPC procedures are public.
- Quiz score and matching progress are client-session only
  (`src/stores/quizStore.ts`, component state); the
  `User`/`Progress`/`QuizSession`/`QuizAnswer` tables are unused.
- Pronunciation depends on the external `tts.cuddle.bar` service;
  `audioUrl` columns exist but are not used for playback.
- Matching-game Study Mode shows the previously selected set and is
  empty before any set is chosen.
- `getRule1To3Item` and `thai.getSet` are implemented but unused by
  the UI.
