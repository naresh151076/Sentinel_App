import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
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
import { RiskIndicator } from "@/components/shared/status-badges";
import { MONITORING_COPY } from "@/constants/copy";
import { ALERT_STATUS } from "@/constants/status";
import type { AlertStatus, MonitoringAlert } from "@/models/monitoring";

const COPY = MONITORING_COPY.alerts;

function StatusBadge({ status }: { status: AlertStatus }) {
  return <Badge variant={ALERT_STATUS[status]}>{COPY.status[status]}</Badge>;
}

function affectedLabel(count: number) {
  return `${count} ${count === 1 ? COPY.approval : COPY.approvals}`;
}

/**
 * Alerts requiring attention. Sized by its own container, not the viewport:
 * stacked rows when narrow, a table from 36rem; Detected and Source columns
 * appear as the panel widens (desktop / big-screen grids).
 */
export function AlertsPanel({
  alerts,
  className,
}: {
  alerts: MonitoringAlert[];
  className?: string;
}) {
  const newCount = alerts.filter((alert) => alert.status === "new").length;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{COPY.title}</CardTitle>
        {newCount > 0 ? (
          <CardAction>
            <Badge variant="attention" size="lg">
              {newCount} {COPY.newSuffix}
            </Badge>
          </CardAction>
        ) : null}
      </CardHeader>

      <div className="@container">
        {/* Narrow: one white row per alert, action under the text. */}
        <ItemGroup className="@xl:hidden">
          {alerts.map((alert) => (
            <Item key={alert.id} variant="surface" align="start" className="flex-col">
              <ItemContent className="w-full gap-1">
                <div className="flex items-start justify-between gap-3">
                  <ItemTitle>{alert.title}</ItemTitle>
                  <StatusBadge status={alert.status} />
                </div>
                <ItemDescription>{alert.detail}</ItemDescription>
              </ItemContent>
              <div className="flex w-full items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <RiskIndicator riskLevel={alert.impact} />
                  <span className="type-caption text-muted-foreground">
                    {affectedLabel(alert.affected)} · {alert.detected}
                  </span>
                </div>
                <ItemActions>
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={alert.href}>{COPY.review}</Link>
                  </Button>
                </ItemActions>
              </div>
            </Item>
          ))}
        </ItemGroup>

        {/* Wide: scannable table. */}
        <div className="-mx-3 hidden @xl:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{COPY.columns.change}</TableHead>
                <TableHead className="hidden @5xl:table-cell">
                  {COPY.columns.source}
                </TableHead>
                <TableHead className="text-right">{COPY.columns.affected}</TableHead>
                <TableHead>{COPY.columns.impact}</TableHead>
                <TableHead>{COPY.columns.status}</TableHead>
                <TableHead className="hidden @3xl:table-cell">
                  {COPY.columns.detected}
                </TableHead>
                <TableHead>
                  <span className="sr-only">{COPY.columns.action}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="w-full whitespace-normal">
                    <div className="type-label text-ink">{alert.title}</div>
                    <div className="type-caption text-muted-foreground">
                      {alert.detail}
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground @5xl:table-cell">
                    {alert.source}
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums text-ink">
                    {alert.affected}
                  </TableCell>
                  <TableCell>
                    <RiskIndicator riskLevel={alert.impact} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={alert.status} />
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground @3xl:table-cell">
                    {alert.detected}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={alert.href}>{COPY.review}</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
}
