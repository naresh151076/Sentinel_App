import * as React from "react"

import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"

/** BarList — ranked horizontal bars (label · bar · value). Scales to the max. */
interface BarListItem {
  id: string
  label: string
  value: number
}

function BarList({
  items,
  className,
  ...props
}: React.ComponentProps<"ul"> & { items: BarListItem[] }) {
  const max = Math.max(1, ...items.map((item) => item.value))
  return (
    <ul
      data-slot="bar-list"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-4">
          <span className="w-36 shrink-0 text-sm font-semibold text-ink">
            {item.label}
          </span>
          <Progress
            tone="ink"
            value={item.value}
            max={max}
            aria-label={item.label}
            className="flex-1"
          />
          <span className="w-8 shrink-0 text-right text-sm font-semibold tabular-nums text-ink">
            {item.value}
          </span>
        </li>
      ))}
    </ul>
  )
}

export { BarList, type BarListItem }
