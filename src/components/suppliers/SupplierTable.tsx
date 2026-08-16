import type { Supplier } from "@/types/supplier";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function SupplierTable({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs font-medium text-muted-foreground">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Website</th>
            <th className="px-4 py-3">Added</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr
              key={supplier.id}
              className="border-b border-border last:border-b-0 align-top"
            >
              <td className="px-4 py-3 font-medium">{supplier.name}</td>
              <td className="px-4 py-3 text-muted-foreground">
                {supplier.category ?? <Dash />}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {supplier.contactEmail ? (
                  <a
                    href={`mailto:${supplier.contactEmail}`}
                    className="text-accent hover:underline"
                  >
                    {supplier.contactName ?? supplier.contactEmail}
                  </a>
                ) : (
                  (supplier.contactName ?? <Dash />)
                )}
              </td>
              <td className="px-4 py-3 text-muted-foreground tabular-nums">
                {supplier.contactPhone ?? <Dash />}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {supplier.website ? (
                  <a
                    href={supplier.website}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-accent hover:underline"
                  >
                    {supplier.website.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <Dash />
                )}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                {dateFormatter.format(new Date(supplier.createdAt))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Dash() {
  return <span className="text-border">—</span>;
}
