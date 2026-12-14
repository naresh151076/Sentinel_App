import { ArrowRight } from "lucide-react";
import { MY_REQUESTS_COPY } from "@/constants/copy";
import { cn } from "@/lib/utils";
import type { MyRequestItem } from "@/models/my-requests";

/**
 * The request's next step. When it is the user's to take it reads in ink
 * behind a red arrow — the one "needs your action" signal on the page (an
 * arrow, not a dot, so it never reads as the risk dot beside it).
 */
export function NextStep({
  item,
  className,
}: {
  item: Pick<MyRequestItem, "nextStep" | "awaitingYou">;
  className?: string;
}) {
  if (!item.awaitingYou) {
    return (
      <span className={cn("inline-flex items-center text-sm text-muted-foreground", className)}>
        {item.nextStep}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-semibold text-ink",
        className
      )}
    >
      <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <span className="sr-only">{MY_REQUESTS_COPY.yourAction}: </span>
      {item.nextStep}
    </span>
  );
}
