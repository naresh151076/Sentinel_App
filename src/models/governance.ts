
export type RequestStatus =
  | "draft"
  | "in-review"
  | "pending-approval"
  | "approved"
  | "rejected"
  | "escalated";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type ResidencyTier = "R1" | "R2" | "R3" | "R4";

export interface GovernanceStat {
  id: string;
  value: number;
  label: string;
  sublabel: string;
  emphasis?: boolean;
  /** Where the tile leads ("View all"). */
  href: string;
}

/** Quiet footer line: Sentinel keeps watching approved usages. */
export interface MonitoringNote {
  monitoredCount: number;
  href: string;
}

export type RequestBadgeVariant = "critical" | "neutral" | "dark";

export interface RequestBadge {
  label: string;
  variant: RequestBadgeVariant;
}

export interface RecentRequestItem {
  id: string;
  title: string;
  subtitle: string;
  badge: RequestBadge;
  href: string;
}

export interface AttentionItem {
  id: string;
  title: string;
  description: string;
  href: string;
}
