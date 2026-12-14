import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon-tile";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

interface ActionBannerProps {
  icon: ReactNode;
  title: ReactNode;
  /** Buttons. On the default inverse (black) tone use `default` + `secondary`. */
  actions: ReactNode;
  tone?: "inverse" | "default";
}

/**
 * ActionBanner — "recommended next step" strip with CTAs. Black by default:
 * the SG black accent that anchors the bottom of a decision flow.
 */
export function ActionBanner({
  icon,
  title,
  actions,
  tone = "inverse",
}: ActionBannerProps) {
  const isInverse = tone === "inverse";
  return (
    <Card tone={tone} size="sm">
      <Item size="flush" className="flex-col items-start md:flex-row md:items-center">
        <ItemMedia>
          <IconTile tone={isInverse ? "primary" : "surface"}>{icon}</IconTile>
        </ItemMedia>
        <ItemContent>
          <ItemTitle className={isInverse ? "text-ink-foreground" : undefined}>
            {title}
          </ItemTitle>
        </ItemContent>
        <ItemActions className="flex-wrap">{actions}</ItemActions>
      </Item>
    </Card>
  );
}
