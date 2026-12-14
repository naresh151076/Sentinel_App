import type { ReplySegment } from "@/models/interpreted-request";

/**
 * Renders text segments, emphasising the ones flagged by the model
 * (e.g. system names Sentinel consulted). Keeps markup out of data.
 */
export function HighlightedText({ segments }: { segments: ReplySegment[] }) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.emphasis ? (
          <strong key={index} className="font-semibold text-primary">
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
