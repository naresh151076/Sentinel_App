import { HighlightedText } from "@/components/shared/highlighted-text";
import { INTAKE_COPY } from "@/constants/copy";
import type { ReplySegment } from "@/models/interpreted-request";

interface IntakeHeadingProps {
  title: ReplySegment[];
  firstName?: string;
}

/**
 * The statement on conversation entry screens (Home, empty New Request):
 * a quiet "Bonjour, Amélie" greeting over the display statement, its key
 * word in SG red. No decorative marks — the SG logo is the only brand device.
 * Phones: left-aligned, editorial. md+: centred over the composer.
 */
export function IntakeHeading({ title, firstName }: IntakeHeadingProps) {
  return (
    <div className="flex flex-col items-start gap-3 md:items-center md:text-center">
      {firstName ? (
        <p className="type-eyebrow text-muted-foreground">
          {INTAKE_COPY.greeting}, {firstName}
        </p>
      ) : null}
      <h1 className="type-display text-balance">
        <HighlightedText segments={title} />
      </h1>
    </div>
  );
}
