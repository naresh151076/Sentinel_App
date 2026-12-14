import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusDot } from "@/components/ui/status-dot";
import { ASSESSMENT_COPY } from "@/constants/copy";
import { RISK_LEVEL } from "@/constants/status";
import type { NextStep, Recommendation, RiskOutcome } from "@/models/assessment";

function Eyebrow({ children }: { children: string }) {
  return <span className="type-eyebrow text-ink-foreground/60">{children}</span>;
}

/**
 * The decision — recommendation, risk and confidence, rationale, conditions
 * and the next action — in one black block: the first thing the eye lands on.
 */
export function DecisionCard({
  riskOutcome,
  recommendation,
  nextStep,
}: {
  riskOutcome: RiskOutcome;
  recommendation: Recommendation;
  nextStep: NextStep;
}) {
  const risk = RISK_LEVEL[riskOutcome.riskLevel];

  return (
    <Card tone="inverse" className="gap-6">
      <div className="flex flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Eyebrow>{ASSESSMENT_COPY.recommendation}</Eyebrow>
          <h2 className="type-title text-ink-foreground">{recommendation.decision}</h2>
        </div>
        <dl className="flex shrink-0 gap-6">
          <div className="flex flex-col gap-1">
            <dt>
              <Eyebrow>{ASSESSMENT_COPY.risk}</Eyebrow>
            </dt>
            <dd className="flex items-center gap-2 type-section text-ink-foreground">
              <StatusDot tone={risk.dot} size="lg" />
              {risk.shortLabel}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt>
              <Eyebrow>{ASSESSMENT_COPY.confidence}</Eyebrow>
            </dt>
            <dd className="type-section tabular-nums text-ink-foreground">
              {riskOutcome.confidencePercent}%
            </dd>
          </div>
        </dl>
      </div>

      <p className="type-body text-ink-foreground/80">{recommendation.rationale}</p>

      <div className="flex flex-col gap-3">
        <Eyebrow>{ASSESSMENT_COPY.conditions}</Eyebrow>
        <ul className="flex flex-col gap-2">
          {recommendation.conditions.map((condition) => (
            <li key={condition} className="flex gap-2 type-body text-ink-foreground">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              {condition}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex flex-wrap gap-2">
          <Button>{nextStep.primaryActionLabel}</Button>
          {nextStep.secondaryActionLabel ? (
            <Button variant="secondary">{nextStep.secondaryActionLabel}</Button>
          ) : null}
        </div>
        <span className="type-caption text-ink-foreground/60">
          {ASSESSMENT_COPY.principle}
        </span>
      </div>
    </Card>
  );
}
