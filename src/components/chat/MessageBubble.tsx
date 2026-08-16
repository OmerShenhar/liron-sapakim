import type { ChatMessage } from "@/types/chat";

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full gap-3 ${isUser ? "justify-end" : "justify-start"}`}
    >
      {!isUser && <Avatar />}

      <div
        className={`flex max-w-[80%] flex-col gap-1 ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? "rounded-br-md bg-accent text-accent-foreground"
              : "rounded-bl-md border border-border bg-surface text-foreground"
          }`}
        >
          {message.content}
        </div>
        <span className="px-1 text-[11px] text-muted-foreground">
          {timeFormatter.format(message.createdAt)}
        </span>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-semibold tracking-tight text-accent">
      SA
    </div>
  );
}

export function TypingBubble() {
  return (
    <div className="flex w-full gap-3">
      <Avatar />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-surface px-4 py-3.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
        <span className="sr-only">Supplier Agent is typing</span>
      </div>
    </div>
  );
}
