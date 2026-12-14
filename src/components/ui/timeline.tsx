import * as React from "react"

import { cn } from "@/lib/utils"

/** Timeline — vertical, dated event list (history, audit trail). */
interface TimelineEvent {
  id: string
  date: string
  title: string
  description?: string
}

function Timeline({
  events,
  className,
  ...props
}: React.ComponentProps<"ol"> & { events: TimelineEvent[] }) {
  return (
    <ol data-slot="timeline" className={cn("flex flex-col", className)} {...props}>
      {events.map((event, index) => {
        const isLast = index === events.length - 1
        return (
          <li key={event.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="mt-1.5 size-2.5 shrink-0 rounded-pill bg-primary" />
              {!isLast ? <span className="w-px flex-1 bg-track" /> : null}
            </div>
            <div className={cn("flex flex-col gap-0.5", !isLast && "pb-6")}>
              <span className="type-caption text-muted-foreground">
                {event.date}
              </span>
              <span className="type-label text-ink">{event.title}</span>
              {event.description ? (
                <p className="type-caption text-muted-foreground">
                  {event.description}
                </p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { Timeline, type TimelineEvent }
