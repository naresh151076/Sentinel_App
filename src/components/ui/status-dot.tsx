import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/** StatusDot — small coloured dot for live / risk / state signals. */
const statusDotVariants = cva("relative inline-flex shrink-0 rounded-full", {
  variants: {
    tone: {
      primary: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      ink: "bg-ink",
      muted: "bg-muted-foreground",
    },
    size: {
      sm: "size-1.5",
      md: "size-2",
      lg: "size-2.5",
    },
  },
  defaultVariants: { tone: "primary", size: "md" },
})

function StatusDot({
  className,
  tone,
  size,
  pulse = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusDotVariants> & { pulse?: boolean }) {
  return (
    <span
      data-slot="status-dot"
      aria-hidden="true"
      className={cn(statusDotVariants({ tone, size }), className)}
      {...props}
    >
      {pulse ? (
        <span
          className={cn(
            statusDotVariants({ tone, size }),
            "absolute inset-0 animate-ping opacity-60"
          )}
        />
      ) : null}
    </span>
  )
}

type StatusDotTone = NonNullable<VariantProps<typeof statusDotVariants>["tone"]>

export { StatusDot, statusDotVariants, type StatusDotTone }
