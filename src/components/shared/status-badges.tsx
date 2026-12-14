import { Badge } from "@/components/ui/badge";
import { StatusDot } from "@/components/ui/status-dot";
import {
  APPROVAL_STEP_STATUS,
  REQUEST_STATUS,
  RISK_LEVEL,
} from "@/constants/status";
import type { ApprovalStepStatus } from "@/models/assessment";
import type { RequestStatus, RiskLevel } from "@/models/governance";

/** Request lifecycle status pill. Mapping lives in constants/status.ts. */
export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  const config = REQUEST_STATUS[status];
  return (
    <Badge size="lg" variant={config.variant}>
      {config.label}
    </Badge>
  );
}

/** Risk level pill ("Low risk"). */
export function RiskBadge({ riskLevel }: { riskLevel: RiskLevel }) {
  const config = RISK_LEVEL[riskLevel];
  return (
    <Badge size="lg" variant={config.variant}>
      {config.label}
    </Badge>
  );
}

/** Compact risk indicator for tables: dot + short label. */
export function RiskIndicator({ riskLevel }: { riskLevel: RiskLevel }) {
  const config = RISK_LEVEL[riskLevel];
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
      <StatusDot tone={config.dot} />
      {config.shortLabel}
    </span>
  );
}

/** Approval step status pill. */
export function ApprovalStatusBadge({ status }: { status: ApprovalStepStatus }) {
  const config = APPROVAL_STEP_STATUS[status];
  return (
    <Badge size="lg" variant={config.variant}>
      {config.label}
    </Badge>
  );
}
