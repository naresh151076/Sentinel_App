// Controller: governance usage patterns (quick-start cards, pattern library).
import { COMMON_PATTERNS } from "@/constants/patterns";
import type { UsagePattern } from "@/models/pattern";

export async function getCommonPatterns(): Promise<UsagePattern[]> {
  return COMMON_PATTERNS;
}
