# Supplier Agent

A web-based AI agent that will search a supplier database and add new suppliers
to it, through a chat interface.

**Status: milestone 1 — project foundation.** The UI is a placeholder. There is
no agent, no OpenAI call, no authentication, and no database schema yet.

## Stack

| Concern    | Choice                              |
| ---------- | ----------------------------------- |
| Framework  | Next.js 16 (App Router)             |
| Language   | TypeScript                          |
| Styling    | Tailwind CSS v4                     |
| Data       | Supabase (client wiring only)       |
| AI         | OpenAI API (later milestone)        |
| Hosting    | Vercel (later)                      |

## Getting started

Requires Node 20.9 or newer (`.nvmrc` pins 22 — run `nvm use` if you use nvm).

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project values
npm run dev
```

Open http://localhost:3000.

## Supabase setup

1. **Environment variables.** From the Supabase dashboard, Project Settings →
   API, copy the project URL and the **publishable** key into `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Restart the dev server afterwards — Next.js inlines `NEXT_PUBLIC_*` at build
   time, so a running server will not pick up changes.

2. **Create the table.** Paste `supabase/migrations/0001_create_suppliers.sql`
   into the SQL editor and run it. It creates `public.suppliers`, enables Row
   Level Security, and adds a read policy.

3. **Optional sample data.** Run `supabase/seed.sql` for five example
   suppliers.

4. **Check it.** Visit `/suppliers`. The page reads the table on the server and
   lists every row. If something is wrong it tells you what — missing env vars,
   missing table, unreachable project, or a rejected key.

### On keys and security

Only the publishable key is used, on both the server and the browser. It is
designed to be public and is constrained entirely by your RLS policies. The
service-role key is **not** used anywhere and must never be added with a
`NEXT_PUBLIC_` prefix — that prefix inlines the value into the browser bundle.

⚠️ The migration's read policy grants `select` to the `anon` role, which makes
every supplier row readable by anyone who can load the site. That is acceptable
for seed data during development. **Before entering real supplier contact
details, switch to the authenticated-only policy** commented in the migration
and add sign-in. No insert, update or delete policy exists, so writes are
rejected for now.

## Scripts

| Command             | Does                       |
| ------------------- | -------------------------- |
| `npm run dev`       | Development server         |
| `npm run build`     | Production build           |
| `npm start`         | Serve the production build |
| `npm run lint`      | ESLint                     |
| `npm run typecheck` | TypeScript, no emit        |

CI runs `lint`, `typecheck` and `build` on every push to `main` and on every
pull request — see `.github/workflows/ci.yml`.

If `npm run dev` starts on an unexpected port, check for a `PORT` variable in
your shell (`echo $PORT`); it takes precedence over the default 3000. Override
it per run with `npm run dev -- -p 3000`.

## Layout

Source lives under `src/` (the `--src-dir` Next.js layout), which keeps it
separate from the config files at the repo root. The `@/*` import alias resolves
to `src/*`.

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          Root layout, fonts, metadata
│   │   ├── page.tsx            Homepage — heading + chat placeholder
│   │   ├── suppliers/page.tsx  Reads and lists every supplier
│   │   ├── globals.css         Tailwind import and design tokens
│   │   └── favicon.ico
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatShell.tsx       Chat container, local message state
│   │   │   ├── Composer.tsx        Auto-growing input, Enter to send
│   │   │   ├── MessageBubble.tsx   User/agent bubbles, typing indicator
│   │   │   └── EmptyState.tsx      Intro copy and suggestion chips
│   │   └── suppliers/
│   │       └── SupplierTable.tsx   Table rendering of supplier rows
│   ├── lib/
│   │   ├── env.ts              Env var access with clear errors
│   │   ├── suppliers.ts        listSuppliers() — row mapping, error hints
│   │   └── supabase/
│   │       ├── client.ts       Browser Supabase client
│   │       ├── server.ts       Server Supabase client (per request)
│   │       └── types.ts        Database types matching the migration
│   └── types/
│       ├── chat.ts             ChatMessage / ChatRole
│       └── supplier.ts         Supplier domain model
├── supabase/
│   ├── migrations/             SQL to run in the Supabase SQL editor
│   └── seed.sql                Optional sample suppliers
├── public/                     Static assets, served from /
├── .env.example                Copy to .env.local
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

## What the chat does today

Sending a message appends it to a local list and returns a fixed placeholder
reply after a short delay. Nothing leaves the browser, and nothing persists
across a reload.

## Next milestones

1. ~~Supabase `suppliers` table, migrations, and typed queries.~~ Done.
2. Supplier search backed by the database.
3. OpenAI-driven agent with search and create tools.
4. Authentication, and tightening the RLS read policy.
5. Vercel deployment.
