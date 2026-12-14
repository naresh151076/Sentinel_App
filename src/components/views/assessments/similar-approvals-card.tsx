import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { ASSESSMENT_COPY } from "@/constants/copy";
import type { SimilarApproval } from "@/models/assessment";

export function SimilarApprovalsCard({
  approvals,
}: {
  approvals: SimilarApproval[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{ASSESSMENT_COPY.similarApprovals}</CardTitle>
      </CardHeader>
      <ItemGroup>
        {approvals.map((approval) => (
          <Item key={approval.id} variant="surface" size="sm" interactive asChild>
            <Link href={approval.href}>
              <ItemContent>
                <ItemTitle>{approval.title}</ItemTitle>
                <ItemDescription>
                  {approval.outcome} · {approval.decidedOn}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </ItemActions>
            </Link>
          </Item>
        ))}
      </ItemGroup>
    </Card>
  );
}
