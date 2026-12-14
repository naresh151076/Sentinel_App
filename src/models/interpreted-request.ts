/**
 * The live request draft Sentinel builds from the conversation and the
 * governance metadata. A field without a value is still pending — Sentinel
 * could not resolve it from metadata and will ask for it.
 */
export interface DraftField {
  id: string;
  label: string;
  value?: string;
}

/** A governance system Sentinel read metadata from, and what it found there. */
export interface MetadataSource {
  id: string;
  label: string;
  detail: string;
}

export interface ReplySegment {
  text: string;
  emphasis?: boolean;
}

export interface MatchedPattern {
  name: string;
  preApproved: boolean;
  confidencePercent: number;
  /** Typical approval path for the pattern, in order. */
  approvalPath: string[];
}

export interface InterpretedRequest {
  fields: DraftField[];
  pattern: MatchedPattern;
  sources: MetadataSource[];
}
