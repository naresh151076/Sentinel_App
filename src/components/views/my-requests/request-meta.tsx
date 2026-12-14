import { cn } from "@/lib/utils";
import type { MyRequestItem } from "@/models/my-requests";

/**
 * Secondary line under a request title. Each fact drops out at the tier
 * where it gets its own table column, so nothing is said twice.
 * `columns` = whether this line sits next to the table's tiered columns.
 */
export function RequestMeta({
  item,
  columns = false,
}: {
  item: MyRequestItem;
  columns?: boolean;
}) {
  const parts = [
    { id: "pattern", text: item.patternLabel, hide: columns && "3xl:hidden" },
    item.submittedBy === "You"
      ? null
      : { id: "requester", text: item.submittedBy, hide: columns && "2xl:hidden" },
    { id: "updated", text: item.lastUpdated, hide: columns && "2xl:hidden" },
  ].filter((part) => part !== null);

  return (
    <span
      className={cn(
        "flex flex-wrap gap-x-1.5 type-caption text-muted-foreground",
        columns && "3xl:hidden"
      )}
    >
      {parts.map((part, index) => (
        <span key={part.id} className={cn(part.hide || undefined)}>
          {index > 0 ? (
            <span aria-hidden="true" className="mr-1.5">
              ·
            </span>
          ) : null}
          {part.text}
        </span>
      ))}
    </span>
  );
}
