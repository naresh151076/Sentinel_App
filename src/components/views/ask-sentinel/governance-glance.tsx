import Link from "next/link";
import { Card } from "@/components/ui/card";
import { StatValue } from "@/components/ui/stat";
import type { GovernanceStat } from "@/models/governance";

/**
 * "At a glance": four count tiles (white, inside the grey panel). Each tile
 * is the "View all" link for its list — no separate link text.
 */
export function GovernanceGlance({ stats }: { stats: GovernanceStat[] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {stats.map((stat) => (
        <Card key={stat.id} tone="surface" size="sm" interactive asChild className="gap-1">
          <Link href={stat.href}>
            <StatValue tone={stat.emphasis ? "primary" : "default"} className="text-2xl">
              {stat.value}
            </StatValue>
            <span className="type-caption truncate text-muted-foreground">{stat.label}</span>
          </Link>
        </Card>
      ))}
    </div>
  );
}
