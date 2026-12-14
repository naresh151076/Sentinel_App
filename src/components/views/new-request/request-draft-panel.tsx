"use client";

import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataField, DataFieldGrid } from "@/components/ui/data-field";
import { Progress } from "@/components/ui/progress";
import { SidePanel, type SidePanelSection } from "@/components/shared/side-panel";
import { NEW_REQUEST_COPY } from "@/constants/copy";
import type { DraftField, InterpretedRequest } from "@/models/interpreted-request";

interface RequestDraftPanelProps {
  fields: DraftField[];
  interpreted: InterpretedRequest;
  /** Label of the available submit action, if the draft is ready to send. */
  submitLabel?: string;
  /** Request id once submitted. */
  submittedId?: string;
  onSubmit: () => void;
}

function buildSections(
  fields: DraftField[],
  { pattern, sources }: InterpretedRequest,
): SidePanelSection[] {
  const pending = fields.filter((field) => !field.value).length;
  return [
    {
      id: "details",
      title: NEW_REQUEST_COPY.sections.details,
      count: pending > 0 ? pending : undefined,
      tone: "attention",
      content: (
        <DataFieldGrid columns={2}>
          {fields.map((field) => (
            <DataField
              key={field.id}
              label={field.label}
              value={
                field.value ?? (
                  <span className="text-primary">{NEW_REQUEST_COPY.pending}</span>
                )
              }
            />
          ))}
        </DataFieldGrid>
      ),
    },
    {
      id: "pattern",
      title: NEW_REQUEST_COPY.sections.pattern,
      content: (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <span className="type-label text-ink">{pattern.name}</span>
              {pattern.preApproved ? (
                <Badge variant="success" className="shrink-0">
                  {NEW_REQUEST_COPY.preApproved}
                </Badge>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              <Progress
                value={pattern.confidencePercent}
                aria-label={NEW_REQUEST_COPY.confidenceLabel}
                className="flex-1"
              />
              <span className="type-label tabular-nums text-ink">
                {pattern.confidencePercent}%
              </span>
            </div>
          </div>
          <DataField
            label={NEW_REQUEST_COPY.approvalPathLabel}
            value={pattern.approvalPath.join(" → ")}
          />
        </div>
      ),
    },
    {
      id: "sources",
      title: NEW_REQUEST_COPY.sections.sources,
      count: sources.length,
      content: (
        <ul className="flex flex-col gap-2">
          {sources.map((source) => (
            <li key={source.id} className="flex items-baseline justify-between gap-3">
              <span className="type-label text-ink">{source.label}</span>
              <span className="type-caption text-muted-foreground">{source.detail}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];
}

/** Context panel: the request draft, filling in as the conversation goes. */
export function RequestDraftPanel({
  fields,
  interpreted,
  submitLabel,
  submittedId,
  onSubmit,
}: RequestDraftPanelProps) {
  const footer = submittedId ? (
    <span className="inline-flex items-center gap-2 type-label text-ink">
      <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
      {NEW_REQUEST_COPY.submitted} · {submittedId}
    </span>
  ) : submitLabel ? (
    <Button onClick={onSubmit}>{submitLabel}</Button>
  ) : undefined;

  return (
    <SidePanel
      title={NEW_REQUEST_COPY.panelTitle}
      defaultOpen
      sections={buildSections(fields, interpreted)}
      footer={footer}
    />
  );
}
