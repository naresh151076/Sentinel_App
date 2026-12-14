import Link from "next/link";
import { StatusDot } from "@/components/ui/status-dot";
import { HOME_COPY } from "@/constants/copy";
import type { MonitoringNote as MonitoringNoteModel } from "@/models/governance";

/** Panel footer: one quiet line that Sentinel keeps watching approved usages. */
export function MonitoringNote({ note }: { note: MonitoringNoteModel }) {
  return (
    <Link
      href={note.href}
      className="flex items-center gap-2 type-caption text-muted-foreground transition-colors hover:text-ink"
    >
      <StatusDot tone="success" pulse />
      {HOME_COPY.monitoringNote(note.monitoredCount)}
    </Link>
  );
}
