# learnthai

Thai language learning / quiz game built on the T3 stack
(Next.js, tRPC, Prisma, Tailwind CSS, Mantine).

## Develop

```sh
pnpm install
cp .env.example .env   # set DATABASE_URL
pnpm db:push           # or pnpm db:migrate
pnpm dev               # http://localhost:3233
```

## Test / check

```sh
pnpm test
pnpm check             # lint + typecheck
```

## Docker

```sh
export DATABASE_URL=...   # do not commit real credentials
./dockerbuild.sh
docker run -d --name learnthai -p 8233:8233 -e DATABASE_URL="$DATABASE_URL" learnthai
```

## Notes

- `prisma/` holds the schema, migrations and seed script.
- `pg2mysql/` is a one-off Postgres-to-MySQL migration helper, not part of the app.
- Database dump/backup `.sql` files are local data backups; keep new ones out of git.
