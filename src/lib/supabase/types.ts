/**
 * Database types.
 *
 * Hand-written to match `supabase/migrations/`. Once the Supabase CLI is set up
 * you can regenerate this file instead of editing it by hand:
 *
 *   npx supabase gen types typescript --project-id <ref> > src/lib/supabase/types.ts
 *
 * Column names are snake_case here because that is what Postgres returns.
 * `src/lib/suppliers.ts` maps rows to the camelCase `Supplier` app type.
 */

export interface SupplierRow {
  id: string;
  name: string;
  category: string | null;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  website: string | null;
  notes: string | null;
  created_at: string;
}

export interface SupplierInsert {
  id?: string;
  name: string;
  category?: string | null;
  contact_name?: string | null;
  contact_email?: string | null;
  contact_phone?: string | null;
  website?: string | null;
  notes?: string | null;
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      suppliers: {
        Row: SupplierRow;
        Insert: SupplierInsert;
        Update: Partial<SupplierInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
