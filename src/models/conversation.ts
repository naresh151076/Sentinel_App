import type { IconName } from "@/models/icon";

export type ChatMessageRole = "user" | "sentinel";

export interface ChatMessage {
  id: string;
  role: ChatMessageRole;
  text: string;
}

/** A metadata source Sentinel pulled evidence from. */
export interface EvidenceItem {
  id: string;
  icon: IconName;
  label: string;
  sublabel: string;
}

