import type { IconName } from "@/models/icon";

export type ChatMessageRole = "user" | "sentinel";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  text: string;
}

/** A voice-call marker in the thread (like a call log entry). */
export type CallEventKind = "started" | "ended" | "failed";

export interface CallEvent {
  kind: CallEventKind;
  /** ISO timestamp of the event. */
  at: string;
  /** `ended` only: how long the call lasted. */
  durationSeconds?: number;
}

/** A metadata source Sentinel pulled evidence from. */
export interface EvidenceItem {
  id: string;
  icon: IconName;
  label: string;
  sublabel: string;
}

