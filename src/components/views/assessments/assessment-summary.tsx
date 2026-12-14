import type { Assessment } from "@/models/assessment";
import { ApprovalPathCard } from "@/components/views/assessments/approval-path-card";
import { DecisionBasisCard } from "@/components/views/assessments/decision-basis-card";
import { DecisionCard } from "@/components/views/assessments/decision-card";
import { KeyEvidenceCard } from "@/components/views/assessments/key-evidence-card";
import { SimilarApprovalsCard } from "@/components/views/assessments/similar-approvals-card";

/**
 * Summary layout per tier:
 *  < xl   one column — decision, approval path, basis, then evidence +
 *         precedents (side by side from md).
 *  xl     two columns — [decision + path] | basis; evidence + precedents
 *         share the full-width row below.
 *  2xl+   three columns — [decision + path] | basis | [evidence + precedents].
 */
export function AssessmentSummary({ assessment }: { assessment: Assessment }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2 2xl:grid-cols-3">
      <div className="flex flex-col gap-6">
        <DecisionCard
          riskOutcome={assessment.riskOutcome}
          recommendation={assessment.recommendation}
          nextStep={assessment.nextStep}
        />
        <ApprovalPathCard steps={assessment.approvalPath} />
      </div>
      <DecisionBasisCard decisionBasis={assessment.decisionBasis} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:col-span-2 2xl:col-span-1 2xl:grid-cols-1 2xl:content-start">
        <KeyEvidenceCard items={assessment.keyEvidence} />
        <SimilarApprovalsCard approvals={assessment.decisionBasis.similarApprovals} />
      </div>
    </div>
  );
}
