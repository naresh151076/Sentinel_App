import { NEW_REQUEST_COPY } from "@/constants/copy";
import type { InterpretedRequest } from "@/models/interpreted-request";

/** One quiet line showing what Sentinel did: sources checked → pattern matched. */
export function WorkTrace({ interpreted }: { interpreted: InterpretedRequest }) {
  const { sources, pattern } = interpreted;
  const verdict = [
    pattern.name,
    pattern.preApproved ? NEW_REQUEST_COPY.preApproved : null,
    `${pattern.confidencePercent}%`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <p className="type-caption text-muted-foreground">
      {NEW_REQUEST_COPY.traceChecked} {sources.map((source) => source.label).join(" · ")}
      {" → "}
      <span className="text-ink">{verdict}</span>
    </p>
  );
}
