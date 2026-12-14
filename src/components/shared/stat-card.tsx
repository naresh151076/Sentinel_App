import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatLabel, StatMeta, StatValue } from "@/components/ui/stat";

interface StatCardProps {
  value: ReactNode;
  label: string;
  sublabel?: string;
  /** Red value + meta — use for "needs attention" metrics only. */
  emphasis?: boolean;
  /** Positive trend line shown instead of the sublabel. */
  trendLabel?: string;
  /** Optional visual (e.g. <Sparkline />) between label and meta. */
  children?: ReactNode;
  /** `default` grey card on the canvas; `surface` white when nested in a grey panel. */
  tone?: "default" | "surface";
}

/** Standard KPI tile used on Home, My requests and Monitoring. */
export function StatCard({
  value,
  label,
  sublabel,
  emphasis = false,
  trendLabel,
  children,
  tone = "default",
}: StatCardProps) {
  return (
    <Card size="sm" tone={tone} className="gap-2">
      <StatValue tone={emphasis ? "primary" : "default"}>{value}</StatValue>
      <StatLabel>{label}</StatLabel>
      {children}
      {trendLabel ? (
        <StatMeta tone="success">
          <ArrowUp aria-hidden="true" />
          {trendLabel}
        </StatMeta>
      ) : sublabel ? (
        <StatMeta tone={emphasis ? "primary" : "muted"}>{sublabel}</StatMeta>
      ) : null}
    </Card>
  );
}

/** Responsive grid wrapper for StatCards. */
export function StatGrid({
  children,
  columns = 4,
}: {
  children: ReactNode;
  columns?: 2 | 4;
}) {
  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-2 gap-3"
          : "grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4"
      }
    >
      {children}
    </div>
  );
}
