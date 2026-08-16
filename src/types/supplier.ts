/**
 * Shape of a supplier record.
 *
 * This is the domain model the agent will eventually search over and write to.
 * No Supabase table backs it yet — the schema lands in a later milestone.
 */
export interface Supplier {
  id: string;
  name: string;
  category: string | null;
  contactName: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  website: string | null;
  notes: string | null;
  createdAt: string;
}
