import { IntakeHeading } from "@/components/shared/intake-heading";
import { Composer } from "@/components/shared/composer";
import { PatternGrid } from "@/components/views/ask-sentinel/pattern-grid";
import { HOME_COPY } from "@/constants/copy";
import type { UsagePattern } from "@/models/pattern";

interface AskSentinelHeroProps {
  patterns: UsagePattern[];
  firstName?: string;
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmit: (value: string) => void;
  onVoice: () => void;
}

/**
 * Home intake.
 *   phones   statement centred in the open space; suggestions + composer
 *            anchored to the bottom, in thumb reach (chat-app convention)
 *   md+      one centred group: statement → composer → suggestions
 */
export function AskSentinelHero({
  patterns,
  firstName,
  draft,
  onDraftChange,
  onSubmit,
  onVoice,
}: AskSentinelHeroProps) {
  return (
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-4 md:justify-center md:gap-6 md:pb-16">
      {/* Statement stands apart (40 → 48px); composer + pills stay one group (24px). */}
      <div className="flex flex-1 flex-col justify-center md:mb-4 md:flex-none md:items-center lg:mb-6">
        <IntakeHeading title={HOME_COPY.heroTitle} firstName={firstName} />
      </div>
      <div className="order-3 md:order-2">
        <Composer
          variant="hero"
          value={draft}
          onValueChange={onDraftChange}
          onSubmit={onSubmit}
          onVoice={onVoice}
          placeholder={HOME_COPY.heroPlaceholder}
        />
      </div>
      <div className="order-2 md:order-3">
        <PatternGrid
          patterns={patterns}
          onSelect={(pattern) => onDraftChange(`${pattern.label}: `)}
        />
      </div>
    </div>
  );
}
