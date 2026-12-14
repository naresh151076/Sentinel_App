import type { ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ChatMessageRole } from "@/models/conversation";

const bubbleVariants = cva(
  "type-body max-w-[90%] rounded-surface px-4 py-3 break-words md:max-w-[75%] md:px-5",
  {
    variants: {
      role: {
        user: "rounded-br-tail bg-ink text-ink-foreground",
        sentinel: "rounded-bl-tail bg-muted text-foreground",
      },
    },
  },
);

/** One conversational turn. User = black (right), Sentinel = grey (left). */
export function ChatBubble({
  role,
  children,
}: {
  role: ChatMessageRole;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("flex", role === "user" ? "justify-end" : "justify-start")}
    >
      <div className={bubbleVariants({ role })}>{children}</div>
    </div>
  );
}

/** Message list container with consistent rhythm. */
export function ChatThread({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
