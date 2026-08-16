const SUGGESTIONS = [
  "Find packaging suppliers in Tel Aviv",
  "Which suppliers ship within 48 hours?",
  "Add a new supplier: Nova Textiles",
];

export function EmptyState({
  onSelectSuggestion,
}: {
  onSelectSuggestion: (suggestion: string) => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-sm font-semibold tracking-tight text-accent">
        SA
      </div>

      <div className="max-w-md space-y-2">
        <h2 className="text-base font-medium">
          Search your suppliers, or add a new one
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This is a placeholder interface. The agent is not connected yet —
          messages stay in this tab and nothing is written to the database.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onSelectSuggestion(suggestion)}
            className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
