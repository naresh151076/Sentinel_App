import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { IconTile } from "@/components/ui/icon-tile";
import type { Starter } from "@/models/new-request";

/**
 * Conversation starters on the empty New Request screen. The first (the
 * pilot scenario) is the featured black card with a red tile; the rest are
 * grey. Tapping one sends it as the opening message.
 * Phones: stacked rows above the composer · sm+: three across.
 */
export function StarterCards({
  starters,
  onSelect,
}: {
  starters: Starter[];
  onSelect: (starter: Starter) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
      {starters.map((starter, index) => {
        const featured = index === 0;
        return (
          <Card
            key={starter.id}
            asChild
            size="sm"
            tone={featured ? "inverse" : "default"}
            interactive
            className="flex-row items-center gap-3 sm:flex-col sm:items-start"
          >
            <button type="button" onClick={() => onSelect(starter)}>
              <IconTile tone={featured ? "primary" : "surface"} size="sm">
                <Icon name={starter.icon} />
              </IconTile>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className={featured ? "type-label" : "type-label text-ink"}>
                  {starter.label}
                </span>
                <span
                  className={
                    featured
                      ? "type-caption text-ink-foreground/70"
                      : "type-caption text-muted-foreground"
                  }
                >
                  {starter.pattern}
                </span>
              </span>
              <ArrowUpRight aria-hidden className="size-4 shrink-0 sm:hidden" />
            </button>
          </Card>
        );
      })}
    </div>
  );
}
