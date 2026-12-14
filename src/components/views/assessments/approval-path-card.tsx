import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { IconTile } from "@/components/ui/icon-tile";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ApprovalStatusBadge } from "@/components/shared/status-badges";
import { ASSESSMENT_COPY } from "@/constants/copy";
import type { ApprovalStep } from "@/models/assessment";

/** Compact, ordered approval path — reads well in any column width. */
export function ApprovalPathCard({ steps }: { steps: ApprovalStep[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{ASSESSMENT_COPY.approvalPath}</CardTitle>
      </CardHeader>
      <ol className="flex flex-col gap-2">
        {steps.map((step) => (
          <Item key={step.id} variant="surface" size="sm" asChild>
            <li aria-current={step.status === "current" ? "step" : undefined}>
              <ItemMedia>
                <IconTile tone="neutral" shape="circle">
                  <Icon name={step.icon} />
                </IconTile>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{step.title}</ItemTitle>
                <ItemDescription className="truncate">{step.owner}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ApprovalStatusBadge status={step.status} />
              </ItemActions>
            </li>
          </Item>
        ))}
      </ol>
    </Card>
  );
}
