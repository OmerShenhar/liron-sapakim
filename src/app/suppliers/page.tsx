import Link from "next/link";
import type { Metadata } from "next";

import { SupplierTable } from "@/components/suppliers/SupplierTable";
import { listSuppliers } from "@/lib/suppliers";

export const metadata: Metadata = {
  title: "Suppliers · Supplier Agent",
  description: "Every supplier currently in the database.",
};

// Always read live data rather than serving a cached snapshot.
export const dynamic = "force-dynamic";

export default async function SuppliersPage() {
  const result = await listSuppliers();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-3">
        <Link
          href="/"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Supplier Agent
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">Suppliers</h1>
          {result.ok && (
            <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              {result.suppliers.length}{" "}
              {result.suppliers.length === 1 ? "row" : "rows"}
            </span>
          )}
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A direct read of the <code className="font-mono">suppliers</code>{" "}
          table, to confirm the Supabase connection works. Rendered on the
          server — no data fetching happens in the browser.
        </p>
      </header>

      {!result.ok ? (
        <ErrorPanel error={result.error} hint={result.hint} />
      ) : result.suppliers.length === 0 ? (
        <EmptyPanel />
      ) : (
        <SupplierTable suppliers={result.suppliers} />
      )}
    </main>
  );
}

function ErrorPanel({ error, hint }: { error: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-sm font-medium">Could not read suppliers</h2>
      <p className="mt-2 font-mono text-xs break-words text-muted-foreground">
        {error}
      </p>
      {hint && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

function EmptyPanel() {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-sm font-medium">Connected, but no rows</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        The query succeeded and returned nothing. Either the table really is
        empty — run <code className="font-mono">supabase/seed.sql</code> in the
        SQL editor for a few sample suppliers — or Row Level Security is
        filtering every row out. RLS returns an empty list rather than an
        error, so check that the select policy from the migration was applied.
      </p>
    </div>
  );
}
