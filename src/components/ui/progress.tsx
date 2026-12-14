import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Progress — native <progress> styled via pseudo-elements, so a dynamic value
 * needs no inline style. Accessible by default (implicit progressbar role).
 */
const progressVariants = cva(
  "block w-full appearance-none overflow-hidden rounded-full border-0 bg-track [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-track [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:transition-all [&::-moz-progress-bar]:rounded-full",
  {
    variants: {
      tone: {
        primary:
          "[&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary",
        ink: "[&::-webkit-progress-value]:bg-ink [&::-moz-progress-bar]:bg-ink",
      },
      size: {
        sm: "h-1",
        default: "h-1.5",
        lg: "h-2",
      },
    },
    defaultVariants: { tone: "primary", size: "default" },
  }
)

function Progress({
  className,
  value = 0,
  max = 100,
  tone,
  size,
  ...props
}: Omit<React.ComponentProps<"progress">, "value" | "max"> &
  VariantProps<typeof progressVariants> & { value?: number; max?: number }) {
  return (
    <progress
      data-slot="progress"
      value={value}
      max={max}
      className={cn(progressVariants({ tone, size }), className)}
      {...props}
    />
  )
}

export { Progress, progressVariants }
