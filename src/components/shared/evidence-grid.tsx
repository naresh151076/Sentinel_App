import { Icon } from "@/components/ui/icon";
import { IconTile } from "@/components/ui/icon-tile";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { IconName } from "@/models/icon";

interface EvidenceGridItem {
  id: string;
  icon: IconName;
  label: string;
  sublabel: string;
}

/**
 * Grid of source/evidence tiles (Data Catalog, App Catalog, DataGO, SGI…).
 * Pick `tone` for where the grid sits (see props).
 */
export function EvidenceGrid({
  items,
  columns = 4,
  tone = "muted",
}: {
  items: EvidenceGridItem[];
  columns?: 2 | 4;
  /** `muted` (grey) on the white canvas; `surface` (white) inside a grey Card. */
  tone?: "muted" | "surface";
}) {
  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-1 gap-3 md:grid-cols-2"
          : "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
      }
    >
      {items.map((item) => (
        <Item key={item.id} variant={tone}>
          <ItemMedia>
            <IconTile tone={tone === "muted" ? "surface" : "neutral"}>
              <Icon name={item.icon} />
            </IconTile>
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="truncate">{item.label}</ItemTitle>
            <ItemDescription className="truncate">{item.sublabel}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  );
}
