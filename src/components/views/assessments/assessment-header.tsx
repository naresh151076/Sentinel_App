import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page";
import { RequestStatusBadge } from "@/components/shared/status-badges";
import { ASSESSMENT_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import type { AssessmentHeader as AssessmentHeaderModel } from "@/models/assessment";

export function AssessmentHeader({ header }: { header: AssessmentHeaderModel }) {
  return (
    <PageHeader
      back={{ href: ROUTES.myRequests, label: ASSESSMENT_COPY.back }}
      title={header.title}
      titleAddon={<RequestStatusBadge status={header.status} />}
      description={`${header.referenceId} · ${ASSESSMENT_COPY.updated} ${header.lastUpdated}`}
      actions={
        <Button variant="secondary">
          <Download />
          {ASSESSMENT_COPY.exportSummary}
        </Button>
      }
    />
  );
}
