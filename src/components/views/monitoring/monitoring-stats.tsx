import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatLabel, StatMeta, StatValue } from "@/components/ui/stat";
import type { MonitoringStat } from "@/models/monitoring";

/**
 * KPI row. Each tile is the "View details" link for its metric.
 * Phone: 2-up with health full width · md: 2 + 3 · xl+: 5 across.
 */
export function MonitoringStats({ stats }: { stats: MonitoringStat[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4 xl:grid-cols-5">
      {stats.map((stat, index) => (
        <Card
          key={stat.id}
          asChild
          size="sm"
          interactive
          className={
            index === 0
              ? "col-span-2 gap-1 md:col-span-3 xl:col-span-1"
              : index === 1
                ? "gap-1 md:col-span-3 xl:col-span-1"
                : "gap-1 md:col-span-2 xl:col-span-1"
          }
        >
          <Link href={stat.href}>
            <StatValue tone={stat.emphasis ? "primary" : "default"}>
              {stat.value}
            </StatValue>
            <StatLabel>{stat.label}</StatLabel>
            {stat.trend ? (
              <StatMeta tone="success">
                <ArrowUp aria-hidden="true" />
                {stat.trend.label}
              </StatMeta>
            ) : stat.sublabel ? (
              <StatMeta tone={stat.emphasis ? "primary" : "muted"}>
                {stat.sublabel}
              </StatMeta>
            ) : null}
          </Link>
        </Card>
      ))}
    </div>
  );
}
