import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { StatusDot } from "@/components/ui/status-dot";
import { REQUEST_DOT } from "@/constants/status";
import { HOME_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import type { RecentRequestItem } from "@/models/governance";

/**
 * Recent requests as plain text rows: a status dot (red = waiting on you),
 * the request name, and its current state. No per-request icons — a
 * request isn't a category.
 */
export function RecentRequests({ requests }: { requests: RecentRequestItem[] }) {
  return (
    <div className="flex flex-col gap-1">
      <ItemGroup className="gap-0">
        {requests.map((item) => (
          <Item key={item.id} size="sm" align="start" interactive asChild>
            <Link href={item.href}>
              <ItemMedia className="pt-1.5">
                <StatusDot tone={REQUEST_DOT[item.badge.variant]} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="truncate text-sm">{item.title}</ItemTitle>
                <ItemDescription className="truncate">{item.subtitle}</ItemDescription>
              </ItemContent>
            </Link>
          </Item>
        ))}
      </ItemGroup>
      <Button variant="link" size="sm" className="self-start px-3" asChild>
        <Link href={ROUTES.myRequests}>{HOME_COPY.viewAll}</Link>
      </Button>
    </div>
  );
}
