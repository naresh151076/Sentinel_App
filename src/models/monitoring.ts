import type { RiskLevel } from "@/models/governance";

export interface MonitoringTrend {
  label: string;
  direction: "up" | "down";
}

/** One control-tower KPI. Each tile drills into its detail view. */
export interface MonitoringStat {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
  /** Needs attention — value + meta render in SG red. */
  emphasis?: boolean;
  /** Positive trend, shown instead of the sublabel. */
  trend?: MonitoringTrend;
  href: string;
}

/** Legacy severity scale (still referenced by constants/status.ts). */

export type AlertImpact = Extract<RiskLevel, "high" | "medium" | "low">;
export type AlertStatus = "new" | "in-review";

/** A catalog metadata change that puts approved usages at risk. */
export interface MonitoringAlert {
  id: string;
  title: string;
  /** Asset + what changed, e.g. "FR_RETAIL_TXN · C2 → C3". */
  detail: string;
  source: string;
  impact: AlertImpact;
  /** Approved usages affected. */
  affected: number;
  status: AlertStatus;
  detected: string;
  href: string;
}

export interface DomainApproval {
  id: string;
  label: string;
  count: number;
}

/** Continuous monitoring → change detected → action taken, for the period. */
export interface MonitoringPipeline {
  monitoredAssets: number;
  clearedByRules: number;
  sentToReview: number;
}
