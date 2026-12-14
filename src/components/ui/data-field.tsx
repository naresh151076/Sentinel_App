import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * DataField — a label/value pair ("Data owner: Retail Banking FR").
 * Wrap several in <DataFieldGrid columns={2}> for a definition-list layout.
 */
function DataField({
  label,
  value,
  media,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  /** Optional leading icon / IconTile. */
  media?: React.ReactNode
}) {
  return (
    <div
      data-slot="data-field"
      className={cn("flex min-w-0 items-start gap-3", className)}
      {...props}
    >
      {media ? (
        <div className="flex shrink-0 text-muted-foreground [&_svg]:size-5">
          {media}
        </div>
      ) : null}
      <dl className="flex min-w-0 flex-col gap-0.5">
        <dt className="type-caption text-muted-foreground">{label}</dt>
        <dd className="type-label text-ink">{value}</dd>
      </dl>
    </div>
  )
}

const dataFieldGridVariants = cva("grid gap-x-6 gap-y-4", {
  variants: {
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    },
  },
  defaultVariants: { columns: 2 },
})

function DataFieldGrid({
  className,
  columns,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof dataFieldGridVariants>) {
  return (
    <div
      data-slot="data-field-grid"
      className={cn(dataFieldGridVariants({ columns }), className)}
      {...props}
    />
  )
}

export { DataField, DataFieldGrid }
