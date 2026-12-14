import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * VoiceOrb — the live presence indicator for voice mode.
 *   listening  SG-red core with expanding ripples (your turn)
 *   thinking   ink core, slow breathe
 *   speaking   ink core with equaliser bars (Sentinel's turn)
 *   idle       quiet grey core
 */
type VoiceOrbState = "idle" | "listening" | "thinking" | "speaking"

const coreVariants = cva(
  "relative flex items-center justify-center rounded-full transition-colors duration-300",
  {
    variants: {
      state: {
        idle: "bg-track",
        listening: "bg-primary",
        thinking: "animate-voice-breathe bg-ink",
        speaking: "bg-ink",
      },
      size: {
        md: "size-11",
        lg: "size-16",
      },
    },
    defaultVariants: { state: "idle", size: "md" },
  }
)

const BAR_DELAYS = [
  "[animation-delay:0ms]",
  "[animation-delay:180ms]",
  "[animation-delay:360ms]",
  "[animation-delay:120ms]",
  "[animation-delay:240ms]",
] as const

function VoiceOrb({
  state = "idle",
  size = "md",
  className,
  ...props
}: React.ComponentProps<"div"> & { state?: VoiceOrbState; size?: "md" | "lg" }) {
  return (
    <div
      data-slot="voice-orb"
      data-state={state}
      aria-hidden="true"
      className={cn("relative flex shrink-0 items-center justify-center", className)}
      {...props}
    >
      {state === "listening" ? (
        <>
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/25" />
          <span className="absolute -inset-1.5 rounded-full bg-primary/10" />
        </>
      ) : null}
      <span className={coreVariants({ state, size })}>
        {state === "speaking" ? (
          <span className="flex h-1/2 items-center gap-0.5">
            {BAR_DELAYS.map((delay, index) => (
              <span
                key={index}
                className={cn(
                  "h-full w-0.5 origin-center animate-voice-wave rounded-full bg-ink-foreground",
                  delay
                )}
              />
            ))}
          </span>
        ) : (
          <span className="size-2 rounded-full bg-ink-foreground/90" />
        )}
      </span>
    </div>
  )
}

export { VoiceOrb, type VoiceOrbState }
