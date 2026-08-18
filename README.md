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

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project values
npm run dev
```

Open http://localhost:3000.

The app renders without valid Supabase credentials — nothing reads from
Supabase yet. The clients in `src/lib/supabase/` throw a descriptive error the
first time they are called with the env vars unset.

### Environment variables

`.env.local` is git-ignored; `.env.example` lists every name with placeholder
values. Only `NEXT_PUBLIC_*` variables reach the browser — the WhatsApp
credentials are unprefixed on purpose and stay on the server.

| Variable                               | Scope   | Used by                    |
| -------------------------------------- | ------- | -------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Browser | `src/lib/env.ts`           |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser | `src/lib/env.ts`           |
| `WHATSAPP_ACCESS_TOKEN`                | Server  | `src/lib/whatsapp/env.ts`  |
| `WHATSAPP_PHONE_NUMBER_ID`             | Server  | `src/lib/whatsapp/env.ts`  |
| `WHATSAPP_BUSINESS_ACCOUNT_ID`         | Server  | `src/lib/whatsapp/env.ts`  |
| `WHATSAPP_WEBHOOK_VERIFY_TOKEN`        | Server  | `src/lib/whatsapp/env.ts`  |

## Scripts

| Command         | Does                          |
| --------------- | ----------------------------- |
| `npm run dev`   | Development server            |
| `npm run build` | Production build              |
| `npm start`     | Serve the production build    |
| `npm run lint`  | ESLint                        |

## Layout

Source lives under `src/` (the `--src-dir` Next.js layout), which keeps it
separate from the config files at the repo root. The `@/*` import alias resolves
to `src/*`.

```
├── src/
│   ├── app/
│   │   ├── api/whatsapp/webhook/
│   │   │   └── route.ts        Meta webhook: GET verify, POST log-only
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
│   │   ├── supabase/
│   │   │   ├── client.ts       Browser Supabase client
│   │   │   └── server.ts       Server Supabase client (per request)
│   │   └── whatsapp/
│   │       └── env.ts          WhatsApp Cloud API credentials (server only)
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
