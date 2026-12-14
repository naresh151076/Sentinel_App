import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ROUTES } from "@/constants/routes";
import type { UsagePattern } from "@/models/pattern";

/**
 * Common patterns as one inline row of pill suggestions under the composer,
 * plus a quiet "All patterns" link. Phones: one swipeable line.
 */
export function PatternGrid({
  patterns,
  onSelect,
}: {
  patterns: UsagePattern[];
  onSelect?: (pattern: UsagePattern) => void;
}) {
  return (
    <div className="scrollbar-hide -mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
      {patterns.map((pattern) => (
        <Button
          key={pattern.id}
          variant="suggestion"
          size="sm"
          onClick={() => onSelect?.(pattern)}
        >
          <Icon name={pattern.icon} />
          {pattern.label}
        </Button>
      ))}
      <Button variant="suggestion" size="sm" asChild>
        <Link href={ROUTES.patternsLibrary}>
          All patterns
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
