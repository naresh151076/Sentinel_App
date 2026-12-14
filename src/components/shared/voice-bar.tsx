"use client";

import { Mic, MicOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VoiceOrb } from "@/components/ui/voice-orb";
import { VOICE_COPY } from "@/constants/copy";
import type { VoiceState } from "@/lib/use-voice-conversation";

interface VoiceBarProps {
  state: VoiceState;
  /** Live transcript while the user is speaking. */
  interim: string;
  muted: boolean;
  onToggleMute: () => void;
  onEnd: () => void;
}

/**
 * VoiceBar — takes the composer's place while voice mode is on. Orb shows
 * whose turn it is; the user's words appear live as they speak; Sentinel's
 * reply types into the thread in step with its voice. Talking over Sentinel
 * interrupts it (full duplex).
 */
export function VoiceBar({ state, interim, muted, onToggleMute, onEnd }: VoiceBarProps) {
  const orbState = state === "off" ? "idle" : muted && state === "listening" ? "idle" : state;
  const label = muted ? VOICE_COPY.muted : VOICE_COPY.states[state];

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-xl bg-muted p-2 pl-3 animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <VoiceOrb state={orbState} />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="type-label text-ink">{label}</span>
        {interim ? (
          <span className="line-clamp-2 type-caption text-foreground">{interim}</span>
        ) : null}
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
      <Button variant="ink" size="icon-touch" aria-label={VOICE_COPY.end} onClick={onEnd}>
        <X />
      </Button>
    </div>
  );
}
