import { Phone, PhoneMissed, PhoneOff } from "lucide-react";
import { cva } from "class-variance-authority";
import { VOICE_COPY } from "@/constants/copy";
import { formatClockTime, formatDuration } from "@/lib/format";
import type { CallEvent as CallEventModel, CallEventKind } from "@/models/conversation";

const ICONS: Record<CallEventKind, typeof Phone> = {
  started: Phone,
  ended: PhoneOff,
  failed: PhoneMissed,
};

const callEventVariants = cva(
  "inline-flex items-center gap-2 rounded-pill bg-muted px-3 py-1.5 type-caption [&_svg]:size-3.5",
  {
    variants: {
      kind: {
        started: "text-muted-foreground [&_svg]:text-success",
        ended: "text-muted-foreground [&_svg]:text-ink",
        failed: "text-muted-foreground [&_svg]:text-primary",
      },
    },
  },
);

/**
 * A call-log marker in the conversation, centred between turns:
 * "Voice call started · 14:02" / "Voice call ended · 2:34 · 14:05".
 */
export function CallEvent({ event }: { event: CallEventModel }) {
  const Glyph = ICONS[event.kind];
  const duration =
    event.kind === "ended" && event.durationSeconds !== undefined
      ? formatDuration(event.durationSeconds)
      : null;

  return (
    <div className="flex justify-center animate-in fade-in duration-300">
      <p className={callEventVariants({ kind: event.kind })}>
        <Glyph aria-hidden />
        <span className="font-semibold text-ink">{VOICE_COPY.events[event.kind]}</span>
        {duration ? <span className="tabular-nums">· {duration}</span> : null}
        <time dateTime={event.at} className="tabular-nums">
          · {formatClockTime(event.at)}
        </time>
      </p>
    </div>
  );
}
