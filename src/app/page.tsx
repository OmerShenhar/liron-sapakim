import Link from "next/link";

import { ChatShell } from "@/components/chat/ChatShell";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Supplier Agent
          </h1>
          <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            Preview
          </span>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Search the supplier database and add new suppliers, in plain language.{" "}
          <Link
            href="/suppliers"
            className="text-accent underline-offset-2 hover:underline"
          >
            Browse the suppliers table
          </Link>
          .
        </p>
      </header>

      <ChatShell />
    </main>
  );
}
