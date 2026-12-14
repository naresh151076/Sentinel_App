import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Card — the one container for grouped content. Flat: no border, no shadow.
 * Layering rule: white canvas → `tone="default"` (soft grey card) →
 * nested `tone="surface"` / white Items. `muted` = grey tile on the canvas.
 */
const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-surface p-(--card-spacing) text-card-foreground outline-none [--card-spacing:--spacing(4)] md:[--card-spacing:--spacing(6)] data-[size=sm]:[--card-spacing:--spacing(3)] md:data-[size=sm]:[--card-spacing:--spacing(4)] data-[size=lg]:[--card-spacing:--spacing(5)] md:data-[size=lg]:[--card-spacing:--spacing(8)] has-data-[slot=card-footer]:pb-0",
  {
    variants: {
      tone: {
        default: "bg-card",
        muted: "bg-muted",
        surface: "bg-surface",
        inverse: "bg-ink text-ink-foreground",
        attention: "bg-primary/5",
      },
      interactive: {
        true: "cursor-pointer text-left transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
        false: "",
      },
    },
    compoundVariants: [
      { tone: "default", interactive: true, className: "hover:bg-accent" },
      { tone: "surface", interactive: true, className: "hover:bg-muted" },
      { tone: "muted", interactive: true, className: "hover:bg-accent" },
      { tone: "attention", interactive: true, className: "hover:bg-primary/10" },
      { tone: "inverse", interactive: true, className: "hover:bg-ink/85" },
    ],
    defaultVariants: { tone: "default", interactive: false },
  }
)

function Card({
  className,
  size = "default",
  tone,
  interactive,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & {
    size?: "default" | "sm" | "lg"
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="card"
      data-size={size}
      data-tone={tone ?? "default"}
      className={cn(cardVariants({ tone, interactive }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min items-start gap-1 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="card-title"
      className={cn(
        "type-section text-ink group-data-[tone=inverse]/card:text-ink-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn(
        "type-caption text-muted-foreground group-data-[tone=inverse]/card:text-ink-foreground/70",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "-mx-(--card-spacing) flex items-center bg-surface p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
}
