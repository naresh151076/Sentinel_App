import * as React from "react"

import { cn } from "@/lib/utils"

/** Sparkline — tiny trend line with soft area fill. Colour follows `text-*`. */
const WIDTH = 100
const HEIGHT = 32

function Sparkline({
  data,
  className,
  ...props
}: React.ComponentProps<"svg"> & { data: number[] }) {
  const min = Math.min(...data)
  const range = Math.max(...data) - min || 1
  const points = data.map((value, index) => {
    const x = (index / Math.max(1, data.length - 1)) * WIDTH
    const y = HEIGHT - ((value - min) / range) * HEIGHT
    return `${x},${y}`
  })
  const linePath = `M${points.join(" L")}`
  const areaPath = `${linePath} L${WIDTH},${HEIGHT} L0,${HEIGHT} Z`

  return (
    <svg
      data-slot="sparkline"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-10 w-full text-ink", className)}
      {...props}
    >
      <path d={areaPath} fill="currentColor" fillOpacity={0.06} />
      <path
        d={linePath}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export { Sparkline }
