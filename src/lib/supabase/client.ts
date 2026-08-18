import { createBrowserClient } from "@supabase/ssr";

import { getSupabasePublishableKey, getSupabaseUrl } from "@/lib/env";

/**
 * Supabase client for use in Client Components.
 *
 * Nothing in the app calls this yet — it is here so the data layer has a single
 * entry point once the supplier table exists.
 */
export function createClient() {
  return createBrowserClient(getSupabaseUrl(), getSupabasePublishableKey());
}
