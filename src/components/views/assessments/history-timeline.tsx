import { Timeline } from "@/components/ui/timeline";
import type { HistoryEvent } from "@/models/assessment";

/** Audit trail — on the canvas, at a comfortable reading width. */
export function HistoryTimeline({ events }: { events: HistoryEvent[] }) {
  return (
    <Timeline
      className="max-w-3xl"
      events={events.map((event) => ({
        id: event.id,
        date: event.date,
        title: event.actor,
        description: event.description,
      }))}
    />
  );
}
