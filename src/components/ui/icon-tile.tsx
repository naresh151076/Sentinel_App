import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * IconTile — the square/circular chip that holds an icon at the start of a
 * row, card or banner. Pass the icon as the child (`<Icon name=… />` or a
 * lucide component); the tile sizes it.
 */
const iconTileVariants = cva(
  "flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-ink",
        surface: "bg-surface text-ink",
        attention: "bg-primary/10 text-primary",
        primary: "bg-primary text-primary-foreground",
        inverse: "bg-ink text-ink-foreground",
        subtle: "bg-muted text-muted-foreground",
        plain: "text-ink",
      },
      size: {
        sm: "size-8 [&_svg]:size-4",
        md: "size-10 [&_svg]:size-5",
        lg: "size-12 [&_svg]:size-6",
      },
      shape: {
        square: "rounded-tile",
        circle: "rounded-pill",
      },
    },
    defaultVariants: { tone: "neutral", size: "sm", shape: "square" },
  }
)

function IconTile({
  className,
  tone,
  size,
  shape,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof iconTileVariants>) {
  return (
    <span
      data-slot="icon-tile"
      className={cn(iconTileVariants({ tone, size, shape }), className)}
      {...props}
    />
  )
}

type IconTileTone = NonNullable<VariantProps<typeof iconTileVariants>["tone"]>

export { IconTile, iconTileVariants, type IconTileTone }
