import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { IconTile } from "@/components/ui/icon-tile";
import { ApprovalStatusBadge } from "@/components/shared/status-badges";
import type { ApprovalStep } from "@/models/assessment";

/** One tile per approval, in path order: 1 → 3 columns as width allows. */
export function RequiredApprovalsList({ steps }: { steps: ApprovalStep[] }) {
  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
      {steps.map((step) => (
        <Card key={step.id} asChild className="gap-4">
          <li aria-current={step.status === "current" ? "step" : undefined}>
            <div className="flex items-center justify-between gap-3">
              <IconTile tone="surface" shape="circle" size="md">
                <Icon name={step.icon} />
              </IconTile>
              <ApprovalStatusBadge status={step.status} />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="type-section">{step.title}</h2>
              <p className="type-caption text-muted-foreground">{step.owner}</p>
            </div>
            <p className="type-body text-foreground">{step.description}</p>
          </li>
        </Card>
      ))}
    </ol>
  );
}
