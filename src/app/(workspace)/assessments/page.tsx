import { Page } from "@/components/layout/page";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplicablePoliciesList } from "@/components/views/assessments/applicable-policies-list";
import { AssessmentHeader } from "@/components/views/assessments/assessment-header";
import { AssessmentSummary } from "@/components/views/assessments/assessment-summary";
import { EvidenceList } from "@/components/views/assessments/evidence-list";
import { HistoryTimeline } from "@/components/views/assessments/history-timeline";
import { RequiredApprovalsList } from "@/components/views/assessments/required-approvals-list";
import { ASSESSMENT_COPY } from "@/constants/copy";
import { getAssessment } from "@/controllers";

export default async function AssessmentsPage() {
  const assessment = await getAssessment();

  return (
    <Page>
      <AssessmentHeader header={assessment.header} />

      <Tabs defaultValue="summary" className="gap-6">
        <TabsList variant="line">
          {ASSESSMENT_COPY.tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="summary">
          <AssessmentSummary assessment={assessment} />
        </TabsContent>
        <TabsContent value="approvals">
          <RequiredApprovalsList steps={assessment.requiredApprovals} />
        </TabsContent>
        <TabsContent value="policies">
          <ApplicablePoliciesList policies={assessment.applicablePolicies} />
        </TabsContent>
        <TabsContent value="evidence">
          <EvidenceList documents={assessment.evidenceDocuments} />
        </TabsContent>
        <TabsContent value="history">
          <HistoryTimeline events={assessment.history} />
        </TabsContent>
      </Tabs>
    </Page>
  );
}
