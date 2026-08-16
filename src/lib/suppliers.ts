import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { SupplierRow } from "@/lib/supabase/types";
import type { Supplier } from "@/types/supplier";

export type ListSuppliersResult =
  | { ok: true; suppliers: Supplier[] }
  | { ok: false; error: string; hint?: string };

function toSupplier(row: SupplierRow): Supplier {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    contactName: row.contact_name,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    website: row.website,
    notes: row.notes,
    createdAt: row.created_at,
  };
}

/**
 * Turn a Supabase error into an actionable next step.
 *
 * Note that Row Level Security blocking a read is NOT an error — PostgREST
 * returns 200 with an empty array. That case is handled by the page's empty
 * state, not here.
 */
function hintForError(code: string | undefined, message: string): string {
  const lower = message.toLowerCase();

  if (code === "42P01") {
    return "The suppliers table does not exist. Run supabase/migrations/0001_create_suppliers.sql in the Supabase SQL editor.";
  }

  if (
    lower.includes("fetch failed") ||
    lower.includes("econnrefused") ||
    lower.includes("enotfound") ||
    lower.includes("getaddrinfo")
  ) {
    return "Could not reach the Supabase project. Check that NEXT_PUBLIC_SUPABASE_URL is correct and the project is not paused. Restart the dev server after editing .env.local.";
  }

  if (
    code === "PGRST301" ||
    lower.includes("api key") ||
    lower.includes("jwt") ||
    lower.includes("unauthorized")
  ) {
    return "The project rejected the key. Check NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY against Project Settings -> API.";
  }

  return "Check the project URL and publishable key in .env.local, and that the migration in supabase/migrations/ has been run.";
}

/**
 * Read every supplier, ordered by name.
 *
 * Returns a result object rather than throwing, so the page can render a
 * useful message instead of a 500 when the project is not configured yet.
 */
export async function listSuppliers(): Promise<ListSuppliersResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error: "Supabase is not configured.",
      hint: "Copy .env.example to .env.local, fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, then restart the dev server.",
    };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("suppliers")
      .select("*")
      .order("name", { ascending: true });

    if (error) {
      return {
        ok: false,
        error: error.message,
        hint: hintForError(error.code, error.message),
      };
    }

    return { ok: true, suppliers: (data ?? []).map(toSupplier) };
  } catch (caught) {
    return {
      ok: false,
      error: caught instanceof Error ? caught.message : String(caught),
    };
  }
}
