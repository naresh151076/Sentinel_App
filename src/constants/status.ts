/**
 * Domain state → design-system variant mappings. The ONLY place where a
 * business state (request status, risk level, alert severity…) is tied to a
 * visual treatment. Views read from here; they never choose colours.
 */
import type { BadgeVariant } from "@/components/ui/badge";
import type { StatusDotTone } from "@/components/ui/status-dot";
import type { StepState } from "@/components/ui/step-flow";
import type { ApprovalStepStatus } from "@/models/assessment";
import type {
  RequestBadgeVariant,
  RequestStatus,
  RiskLevel,
} from "@/models/governance";
import type { AlertStatus } from "@/models/monitoring";

export const REQUEST_STATUS: Record<
  RequestStatus,
  { label: string; variant: BadgeVariant }
> = {
  draft: { label: "Draft", variant: "neutral" },
  "in-review": { label: "In review", variant: "warning" },
  "pending-approval": { label: "Pending approval", variant: "attention" },
  approved: { label: "Approved", variant: "success" },
  rejected: { label: "Rejected", variant: "destructive" },
  escalated: { label: "Escalated", variant: "inverse" },
};

export const RISK_LEVEL: Record<
  RiskLevel,
  { label: string; shortLabel: string; variant: BadgeVariant; dot: StatusDotTone }
> = {
  low: { label: "Low risk", shortLabel: "Low", variant: "success", dot: "success" },
  medium: { label: "Medium risk", shortLabel: "Medium", variant: "warning", dot: "warning" },
  high: { label: "High risk", shortLabel: "High", variant: "attention", dot: "primary" },
  critical: { label: "Critical risk", shortLabel: "Critical", variant: "inverse", dot: "ink" },
};

export const APPROVAL_STEP_STATUS: Record<
  ApprovalStepStatus,
  { label: string; variant: BadgeVariant; step: StepState }
> = {
  completed: { label: "Completed", variant: "success", step: "complete" },
  current: { label: "In progress", variant: "attention", step: "current" },
  upcoming: { label: "Upcoming", variant: "neutral", step: "upcoming" },
};

/** Monitoring alert workflow state. New = needs action (red). */
export const ALERT_STATUS: Record<AlertStatus, BadgeVariant> = {
  new: "attention",
  "in-review": "warning",
};

/** Legacy quick-badge variants used by Home "Recent requests". */
export const REQUEST_BADGE: Record<RequestBadgeVariant, BadgeVariant> = {
  critical: "attention",
  neutral: "neutral",
  dark: "inverse",
};

/** Same request badges as a quiet dot (lists where a pill would be noise). */
export const REQUEST_DOT: Record<RequestBadgeVariant, StatusDotTone> = {
  critical: "primary",
  neutral: "muted",
  dark: "ink",
};
