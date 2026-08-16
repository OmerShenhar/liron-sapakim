import { createBrowserClient } from "@supabase/ssr";

import { getSupabasePublishableKey, getSupabaseUrl } from "@/lib/env";
import type { Database } from "@/lib/supabase/types";

/**
 * Supabase client for Client Components.
 *
 * Uses the publishable key, which is designed to ship to the browser and is
 * only as permissive as your Row Level Security policies allow. Never pass a
 * service-role key here.
 */
export function createClient() {
  return createBrowserClient<Database>(
    getSupabaseUrl(),
    getSupabasePublishableKey(),
  );
}
