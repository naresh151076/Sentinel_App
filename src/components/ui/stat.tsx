import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Stat primitives — big number + label + supporting meta. Compose them inside
 * a Card (see shared/stat-card.tsx for the standard composition).
 */
const statValueVariants = cva("type-stat", {
  variants: {
    tone: {
      default: "text-ink",
      primary: "text-primary",
    },
  },
  defaultVariants: { tone: "default" },
})

function StatValue({
  className,
  tone,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof statValueVariants>) {
  return (
    <div
      data-slot="stat-value"
      className={cn(statValueVariants({ tone }), className)}
      {...props}
    />
  )
}

function StatLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-label"
      className={cn("type-label text-ink", className)}
      {...props}
    />
  )
}

const statMetaVariants = cva(
  "type-caption inline-flex items-center gap-1 [&_svg]:size-3",
  {
    variants: {
      tone: {
        muted: "text-muted-foreground",
        primary: "font-semibold text-primary",
        success: "font-semibold text-success",
      },
    },
    defaultVariants: { tone: "muted" },
  }
)

function StatMeta({
  className,
  tone,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof statMetaVariants>) {
  return (
    <div
      data-slot="stat-meta"
      className={cn(statMetaVariants({ tone }), className)}
      {...props}
    />
  )
}

export { StatValue, StatLabel, StatMeta }
