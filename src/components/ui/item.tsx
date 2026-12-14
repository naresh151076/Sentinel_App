import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Item — the universal "leading media + text + trailing actions" row/tile.
 * Use it for list rows, evidence tiles, alerts, approvals, options…
 *
 *   <Item variant="muted">
 *     <ItemMedia><IconTile tone="surface"><Icon name="database" /></IconTile></ItemMedia>
 *     <ItemContent>
 *       <ItemTitle>Data Catalog</ItemTitle>
 *       <ItemDescription>2 datasets identified</ItemDescription>
 *     </ItemContent>
 *     <ItemActions>…</ItemActions>
 *   </Item>
 */
const itemVariants = cva(
  "group/item flex w-full gap-3 rounded-tile text-left outline-none",
  {
    variants: {
      variant: {
        plain: "",
        muted: "bg-muted",
        surface: "bg-surface",
      },
      size: {
        default: "p-4",
        sm: "p-3",
        flush: "p-0",
      },
      align: {
        center: "items-center",
        start: "items-start",
      },
      interactive: {
        true: "cursor-pointer transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "plain", interactive: true, className: "hover:bg-muted" },
      { variant: "muted", interactive: true, className: "hover:bg-accent" },
      { variant: "surface", interactive: true, className: "hover:bg-muted" },
    ],
    defaultVariants: {
      variant: "plain",
      size: "default",
      align: "center",
      interactive: false,
    },
  }
)

function Item({
  className,
  variant,
  size,
  align,
  interactive,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="item"
      className={cn(itemVariants({ variant, size, align, interactive }), className)}
      {...props}
    />
  )
}

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-group"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function ItemMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-media"
      className={cn(
        "flex shrink-0 items-center group-has-[[data-slot=item-description]]/item:self-start",
        className
      )}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn("type-label text-ink", className)}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn("type-caption text-muted-foreground", className)}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

export {
  Item,
  ItemGroup,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  itemVariants,
}
