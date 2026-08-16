import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

import { getSupabasePublishableKey, getSupabaseUrl } from "@/lib/env";
import type { Database } from "@/lib/supabase/types";

/**
 * Supabase client for Server Components, Route Handlers and Server Actions.
 * Create a new one per request — never share it across requests.
 *
 * This also uses the publishable key, so it is bound by the same RLS policies
 * as the browser. That is deliberate: it keeps one set of rules to reason
 * about. Privileged server-only access would need a separate client built from
 * a service-role key, which must never be imported into a Client Component.
 *
 * Cookie writes are swallowed when called from a Server Component, where
 * setting cookies is not allowed. That is fine while there is no auth; when
 * auth lands, a middleware client has to take over session refresh.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    getSupabaseUrl(),
    getSupabasePublishableKey(),
    {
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
    },
  );
}
