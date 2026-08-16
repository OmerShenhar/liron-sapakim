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

The app renders without valid Supabase credentials — nothing reads from
Supabase yet. The clients in `src/lib/supabase/` throw a descriptive error the
first time they are called with the env vars unset.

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
│   │   ├── globals.css         Tailwind import and design tokens
│   │   └── favicon.ico
│   ├── components/chat/
│   │   ├── ChatShell.tsx       Chat container, local message state
│   │   ├── Composer.tsx        Auto-growing input, Enter to send
│   │   ├── MessageBubble.tsx   User/agent bubbles, typing indicator
│   │   └── EmptyState.tsx      Intro copy and suggestion chips
│   ├── lib/
│   │   ├── env.ts              Env var access with clear errors
│   │   └── supabase/
│   │       ├── client.ts       Browser Supabase client
│   │       └── server.ts       Server Supabase client (per request)
│   └── types/
│       ├── chat.ts             ChatMessage / ChatRole
│       └── supplier.ts         Supplier domain model (not yet a table)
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

1. Supabase `suppliers` table, migrations, and typed queries.
2. Supplier search backed by the database.
3. OpenAI-driven agent with search and create tools.
4. Authentication.
5. Vercel deployment.
