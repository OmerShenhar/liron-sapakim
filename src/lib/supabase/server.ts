import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

import { getSupabasePublishableKey, getSupabaseUrl } from "@/lib/env";

/**
 * Supabase client for use in Server Components, Route Handlers and Server
 * Actions. Create a new one per request — never share it across requests.
 *
 * Cookie writes are swallowed when called from a Server Component, where
 * setting cookies is not allowed. That is fine today because there is no auth;
 * when auth lands, a middleware client has to take over session refresh.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(getSupabaseUrl(), getSupabasePublishableKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component — see the note above.
        }
      },
    },
  });
}
