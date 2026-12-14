"use client";

import { Mic, MicOff, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VoiceOrb } from "@/components/ui/voice-orb";
import { VOICE_COPY } from "@/constants/copy";
import { formatDuration } from "@/lib/format";
import { useElapsedSeconds } from "@/lib/use-elapsed-seconds";
import type { VoiceState } from "@/lib/use-voice-conversation";

interface VoiceBarProps {
  state: VoiceState;
  /** Live transcript while the user is speaking. */
  interim: string;
  muted: boolean;
  /** Call start (epoch ms) — drives the running timer. */
  startedAt: number | null;
  onToggleMute: () => void;
  onEnd: () => void;
}

/**
 * VoiceBar — the in-call control strip; takes the composer's place while a
 * voice call is live. Orb = whose turn it is · "Voice call · 0:42" timer ·
 * live status or transcript · mute · hang up (red). Talking over Sentinel
 * interrupts it (full duplex).
 */
export function VoiceBar({
  state,
  interim,
  muted,
  startedAt,
  onToggleMute,
  onEnd,
}: VoiceBarProps) {
  const elapsed = useElapsedSeconds(startedAt);
  const orbState = state === "off" || (muted && state === "listening") ? "idle" : state;
  const status = muted ? VOICE_COPY.muted : VOICE_COPY.states[state];

  return (
    <div className="flex items-center gap-3 rounded-pill bg-muted p-2 pl-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <VoiceOrb state={orbState} />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="flex items-baseline gap-2">
          <span className="type-label text-ink">{VOICE_COPY.callLabel}</span>
          <span
            className="type-caption tabular-nums text-muted-foreground"
            aria-label={`${VOICE_COPY.callLabel} ${formatDuration(elapsed)}`}
          >
            {formatDuration(elapsed)}
          </span>
        </p>
        <span role="status" aria-live="polite" className="line-clamp-2 type-caption text-foreground">
          {interim || status}
        </span>
      </div>
      <Button
        variant="ghost"
        size="icon-touch"
        aria-label={muted ? VOICE_COPY.unmute : VOICE_COPY.mute}
        aria-pressed={muted}
        onClick={onToggleMute}
      >
        {muted ? <MicOff /> : <Mic />}
      </Button>
      <Button size="icon-touch" aria-label={VOICE_COPY.end} title={VOICE_COPY.end} onClick={onEnd}>
        <PhoneOff />
      </Button>
    </div>
  );
}
