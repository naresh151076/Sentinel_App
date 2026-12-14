import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import type { PolicyAlignment } from "@/models/assessment";

export function ApplicablePoliciesList({
  policies,
}: {
  policies: PolicyAlignment[];
}) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 3xl:grid-cols-4">
      {policies.map((policy) => (
        <Item key={policy.id} variant="muted" align="start" asChild>
          <li>
            <ItemContent className="gap-1">
              <ItemTitle>{policy.policyName}</ItemTitle>
              <ItemDescription>{policy.rationale}</ItemDescription>
            </ItemContent>
          </li>
        </Item>
      ))}
    </ul>
  );
}
