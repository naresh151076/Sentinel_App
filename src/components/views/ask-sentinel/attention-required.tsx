import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import type { AttentionItem } from "@/models/governance";

/** "Needs attention": white rows — what changed, and its impact in a few words. */
export function AttentionRequired({ items }: { items: AttentionItem[] }) {
  return (
    <ItemGroup className="gap-2">
      {items.map((item) => (
        <Item key={item.id} variant="surface" size="sm" interactive asChild>
          <Link href={item.href}>
            <ItemContent className="min-w-0">
              <ItemTitle className="text-sm">{item.title}</ItemTitle>
              <ItemDescription className="truncate">{item.description}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
            </ItemActions>
          </Link>
        </Item>
      ))}
    </ItemGroup>
  );
}
