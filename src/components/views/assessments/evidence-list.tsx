import { Icon } from "@/components/ui/icon";
import { IconTile } from "@/components/ui/icon-tile";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { EvidenceDocument } from "@/models/assessment";

/** Evidence records — grey tiles on the canvas, never truncated. */
export function EvidenceList({ documents }: { documents: EvidenceDocument[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-3">
      {documents.map((doc) => (
        <Item key={doc.id} variant="muted" asChild>
          <li>
            <ItemMedia>
              <IconTile tone="surface">
                <Icon name={doc.icon} />
              </IconTile>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{doc.label}</ItemTitle>
              <ItemDescription>
                {doc.source} · {doc.retrievedDate}
              </ItemDescription>
            </ItemContent>
          </li>
        </Item>
      ))}
    </ul>
  );
}
