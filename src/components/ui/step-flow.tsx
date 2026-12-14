import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { IconTile, type IconTileTone } from "@/components/ui/icon-tile"

/**
 * StepFlow — a horizontal sequence of steps joined by arrows (approval paths,
 * process workflows). Lives inside a grey Card; steps are white tiles.
 * Stacks vertically on phones (arrows point down), horizontal from md.
 */
type StepState = "complete" | "current" | "upcoming" | "default" | "emphasis"

interface StepFlowStep {
  id: string
  icon: React.ReactNode
  title: string
  description?: string
  state?: StepState
}

const stepVariants = cva(
  "flex w-full flex-1 flex-col items-center gap-3 rounded-tile px-4 py-5 text-center md:py-6",
  {
    variants: {
      state: {
        complete: "bg-surface",
        current: "bg-primary/5",
        upcoming: "bg-surface",
        default: "bg-surface",
        emphasis: "bg-primary/5",
      },
    },
    defaultVariants: { state: "default" },
  }
)

const STATE_TILE_TONE: Record<StepState, IconTileTone> = {
  complete: "inverse",
  current: "primary",
  upcoming: "subtle",
  default: "neutral",
  emphasis: "attention",
}

function StepFlow({
  steps,
  className,
  ...props
}: React.ComponentProps<"ol"> & { steps: StepFlowStep[] }) {
  return (
    <ol
      data-slot="step-flow"
      className={cn("flex flex-col items-stretch gap-2 md:flex-row md:gap-3", className)}
      {...props}
    >
      {steps.map((step, index) => {
        const state = step.state ?? "default"
        return (
          <li key={step.id} className="flex flex-1 flex-col items-center gap-2 md:flex-row md:gap-3">
            <div
              className={stepVariants({ state })}
              aria-current={state === "current" ? "step" : undefined}
            >
              <IconTile tone={STATE_TILE_TONE[state]} shape="circle" size="md">
                {step.icon}
              </IconTile>
              <div className="flex flex-col gap-1">
                <div className="type-label text-ink">{step.title}</div>
                {step.description ? (
                  <p className="type-caption text-muted-foreground">
                    {step.description}
                  </p>
                ) : null}
              </div>
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 rotate-90 text-primary md:rotate-0"
              />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

export { StepFlow, type StepFlowStep, type StepState }
