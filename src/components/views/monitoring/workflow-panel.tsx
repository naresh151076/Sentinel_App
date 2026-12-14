import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MONITORING_COPY } from "@/constants/copy";
import type { MonitoringPipeline } from "@/models/monitoring";

const NUMBER = new Intl.NumberFormat("en-GB");

/**
 * Continuous monitoring → change detected → action taken, as numbers:
 * what Sentinel watches, and how detected changes were resolved
 * (rules evaluate · humans decide). Bars share the detected-changes scale.
 */
export function WorkflowPanel({ pipeline }: { pipeline: MonitoringPipeline }) {
  const copy = MONITORING_COPY.workflow;
  const detected = pipeline.clearedByRules + pipeline.sentToReview;
  const outcomes = [
    { id: "cleared", label: copy.cleared, value: pipeline.clearedByRules, tone: "ink" as const },
    { id: "review", label: copy.review, value: pipeline.sentToReview, tone: "primary" as const },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copy.title}</CardTitle>
      </CardHeader>
      <dl className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-sm font-semibold text-ink">{copy.monitored}</dt>
          <dd className="type-label tabular-nums text-ink">
            {NUMBER.format(pipeline.monitoredAssets)}
          </dd>
        </div>
        {outcomes.map((outcome) => (
          <div key={outcome.id} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-sm font-semibold text-ink">{outcome.label}</dt>
              <dd
                className={
                  outcome.tone === "primary"
                    ? "type-label tabular-nums text-primary"
                    : "type-label tabular-nums text-ink"
                }
              >
                {outcome.value}
              </dd>
            </div>
            <dd>
              <Progress
                tone={outcome.tone}
                value={outcome.value}
                max={detected}
                aria-label={outcome.label}
              />
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
