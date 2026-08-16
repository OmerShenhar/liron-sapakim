"use client";

import { useEffect, useRef, useState } from "react";

import { Composer } from "@/components/chat/Composer";
import { EmptyState } from "@/components/chat/EmptyState";
import { MessageBubble, TypingBubble } from "@/components/chat/MessageBubble";
import type { ChatMessage } from "@/types/chat";

const PLACEHOLDER_REPLY =
  "I can't answer that yet — I'm a placeholder interface. Supplier search and supplier creation arrive in the next milestone, once the database and the agent are wired up.";

const REPLY_DELAY_MS = 700;

let idCounter = 0;

function createId(): string {
  idCounter += 1;
  return `${Date.now()}-${idCounter}`;
}

export function ChatShell() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isReplying, setIsReplying] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const replyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isReplying]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  function handleSubmit() {
    const content = draft.trim();
    if (!content || isReplying) return;

    setMessages((current) => [
      ...current,
      { id: createId(), role: "user", content, createdAt: Date.now() },
    ]);
    setDraft("");
    setIsReplying(true);

    // Canned response — there is no backend call behind this yet.
    replyTimeoutRef.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: "agent",
          content: PLACEHOLDER_REPLY,
          createdAt: Date.now(),
        },
      ]);
      setIsReplying(false);
    }, REPLY_DELAY_MS);
  }

  function handleReset() {
    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    setMessages([]);
    setDraft("");
    setIsReplying(false);
  }

  const hasMessages = messages.length > 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-xs font-medium text-muted-foreground">
          Conversation
        </span>
        <button
          type="button"
          onClick={handleReset}
          disabled={!hasMessages}
          className="rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-surface hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        >
          New chat
        </button>
      </div>

      <div className="scrollbar-subtle min-h-0 flex-1 overflow-y-auto">
        {hasMessages ? (
          <div className="flex flex-col gap-5 px-4 py-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isReplying && <TypingBubble />}
            <div ref={bottomRef} />
          </div>
        ) : (
          <EmptyState onSelectSuggestion={setDraft} />
        )}
      </div>

      <div className="border-t border-border px-4 py-3">
        <Composer
          value={draft}
          onChange={setDraft}
          onSubmit={handleSubmit}
          disabled={isReplying}
        />
        <p className="mt-2 px-1 text-[11px] text-muted-foreground">
          Enter to send, Shift + Enter for a new line.
        </p>
      </div>
    </div>
  );
}
