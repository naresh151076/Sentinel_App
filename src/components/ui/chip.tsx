import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Chip — a non-interactive tag (icon + label) for categorising content,
 * e.g. request tags or metadata sources. For status use Badge instead.
 */
const chipVariants = cva(
  "inline-flex w-fit items-center gap-1.5 rounded-pill font-semibold whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        muted: "bg-muted text-ink",
        surface: "bg-surface text-ink",
      },
      size: {
        default: "px-2.5 py-1.5 text-sm",
        sm: "px-2 py-1 text-xs [&_svg]:size-3.5",
      },
    },
    defaultVariants: { tone: "muted", size: "default" },
  }
)

function Chip({
  className,
  tone,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof chipVariants>) {
  return (
    <span
      data-slot="chip"
      className={cn(chipVariants({ tone, size }), className)}
      {...props}
    />
  )
}

function ChipGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chip-group"
      className={cn("flex flex-wrap gap-2", className)}
      {...props}
    />
  )
}

export { Chip, ChipGroup, chipVariants }
