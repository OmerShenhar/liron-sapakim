/**
 * Environment access with explicit failure messages.
 *
 * Reads use the full `process.env.NEXT_PUBLIC_*` literal rather than a dynamic
 * lookup, because Next.js inlines public env vars at build time by matching the
 * literal text.
 *
 * Only publishable values live here. The service-role key must never be read
 * from a module that a Client Component can import — it belongs in a
 * server-only module, without a NEXT_PUBLIC_ prefix.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

/** True when both Supabase values are present, without throwing. */
export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
}

export function getSupabaseUrl(): string {
  return required("NEXT_PUBLIC_SUPABASE_URL", SUPABASE_URL);
}

export function getSupabasePublishableKey(): string {
  return required(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    SUPABASE_PUBLISHABLE_KEY,
  );
}
