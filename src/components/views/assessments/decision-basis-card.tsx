import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataField } from "@/components/ui/data-field";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { ASSESSMENT_COPY } from "@/constants/copy";
import type { DecisionBasis } from "@/models/assessment";

function SubHeading({ children }: { children: string }) {
  return <h3 className="type-eyebrow text-muted-foreground">{children}</h3>;
}

export function DecisionBasisCard({
  decisionBasis,
}: {
  decisionBasis: DecisionBasis;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{ASSESSMENT_COPY.decisionBasis}</CardTitle>
      </CardHeader>
      <CardContent className="gap-6">
        <Item variant="surface">
          <DataField
            label={ASSESSMENT_COPY.matchedPattern}
            value={decisionBasis.matchedPattern}
          />
        </Item>

        <div className="flex flex-col gap-2">
          <SubHeading>{ASSESSMENT_COPY.policyAlignment}</SubHeading>
          <p className="type-body text-foreground">
            {decisionBasis.policyAlignmentSummary}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <SubHeading>{ASSESSMENT_COPY.applicableRules}</SubHeading>
          <ItemGroup>
            {decisionBasis.applicableRules.map((rule) => (
              <Item key={rule.id} variant="surface" size="sm">
                <ItemContent>
                  <ItemTitle>{rule.name}</ItemTitle>
                  <ItemDescription>{rule.detail}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </CardContent>
    </Card>
  );
}
