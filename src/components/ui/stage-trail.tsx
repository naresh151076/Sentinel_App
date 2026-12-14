import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

/** StageTrail — inline "Stage A › Stage B › Stage C" progress indicator. */
function StageTrail({
  stages,
  activeIndex,
  className,
  ...props
}: React.ComponentProps<"ol"> & { stages: readonly string[]; activeIndex: number }) {
  return (
    <ol
      data-slot="stage-trail"
      className={cn("flex flex-wrap items-center gap-2 text-sm", className)}
      {...props}
    >
      {stages.map((stage, index) => {
        const isActive = index === activeIndex
        const isDone = index < activeIndex
        return (
          <li key={stage} className="flex items-center gap-2">
            <span
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "inline-flex items-center gap-2 font-semibold",
                isActive
                  ? "text-ink"
                  : isDone
                    ? "text-foreground"
                    : "text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-pill text-xs tabular-nums",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isDone
                      ? "bg-ink text-ink-foreground"
                      : "bg-track text-muted-foreground"
                )}
              >
                {index + 1}
              </span>
              {stage}
            </span>
            {index < stages.length - 1 ? (
              <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

export { StageTrail }
