import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  RequestStatusBadge,
  RiskIndicator,
} from "@/components/shared/status-badges";
import { MY_REQUESTS_COPY } from "@/constants/copy";
import type { MyRequestItem } from "@/models/my-requests";
import { NextStep } from "./next-step";
import { RequestMeta } from "./request-meta";

const COPY = MY_REQUESTS_COPY.columns;

/**
 * Requests list. Phones = stacked rows; md+ = table whose columns grow with
 * the width (requester + updated at 2xl, pattern at 3xl). Hidden facts stay
 * in the meta line under the title, so nothing is lost on smaller screens.
 */
export function MyRequestsTable({ requests }: { requests: MyRequestItem[] }) {
  return (
    <>
      <Card size="sm" className="md:hidden">
        <ItemGroup>
          {requests.map((item) => (
            <Item
              key={item.id}
              variant="surface"
              size="sm"
              align="start"
              interactive
              asChild
            >
              <Link href={item.href}>
                <ItemContent className="gap-2">
                  <div className="flex flex-col gap-0.5">
                    <ItemTitle>{item.title}</ItemTitle>
                    <RequestMeta item={item} />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <RequestStatusBadge status={item.status} />
                    <RiskIndicator riskLevel={item.riskLevel} />
                  </div>
                  {item.awaitingYou ? <NextStep item={item} /> : null}
                </ItemContent>
                <ChevronRight
                  className="size-4 shrink-0 self-center text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            </Item>
          ))}
        </ItemGroup>
      </Card>
      <Card size="sm" className="hidden md:flex">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-full">{COPY.request}</TableHead>
              <TableHead className="hidden 3xl:table-cell">{COPY.pattern}</TableHead>
              <TableHead>{COPY.status}</TableHead>
              <TableHead>{COPY.risk}</TableHead>
              <TableHead>{COPY.nextStep}</TableHead>
              <TableHead className="hidden 2xl:table-cell">{COPY.requester}</TableHead>
              <TableHead className="hidden 2xl:table-cell">{COPY.updated}</TableHead>
              <TableHead>
                <span className="sr-only">{MY_REQUESTS_COPY.open}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="min-w-56 whitespace-normal">
                  <Link href={item.href} className="flex flex-col gap-0.5">
                    <span className="type-label text-ink">{item.title}</span>
                    <RequestMeta item={item} columns />
                  </Link>
                </TableCell>
                <TableCell className="hidden text-muted-foreground 3xl:table-cell">
                  {item.patternLabel}
                </TableCell>
                <TableCell>
                  <RequestStatusBadge status={item.status} />
                </TableCell>
                <TableCell>
                  <RiskIndicator riskLevel={item.riskLevel} />
                </TableCell>
                <TableCell>
                  <NextStep item={item} />
                </TableCell>
                <TableCell className="hidden text-muted-foreground 2xl:table-cell">
                  {item.submittedBy}
                </TableCell>
                <TableCell className="hidden text-muted-foreground 2xl:table-cell">
                  {item.lastUpdated}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon-sm" asChild>
                    <Link href={item.href} aria-label={`${MY_REQUESTS_COPY.open} ${item.title}`}>
                      <ChevronRight />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </>
  );
}
