import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Input — form fields use the radius scale (never pill-shaped).
 * `filled` is the default flat style; `ghost` is for inputs embedded in a
 * composite control (e.g. the chat Composer) whose container provides the fill.
 */
const inputVariants = cva(
  "w-full min-w-0 rounded-pill text-foreground transition-colors outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-destructive/20 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-semibold",
  {
    variants: {
      variant: {
        filled: "bg-muted focus-visible:ring-3 focus-visible:ring-ring/40",
        ghost: "bg-transparent",
      },
      size: {
        default: "h-9 px-3 text-base md:text-sm", // ≥16px on phones: iOS never zooms on focus
        lg: "h-12 px-3 text-base",
      },
    },
    defaultVariants: { variant: "filled", size: "default" },
  }
)

function Input({
  className,
  type,
  variant,
  size,
  ...props
}: Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(inputVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Input, inputVariants }
