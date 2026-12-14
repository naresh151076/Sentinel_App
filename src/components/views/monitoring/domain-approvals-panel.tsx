import { BarList } from "@/components/ui/bar-list";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { MONITORING_COPY } from "@/constants/copy";
import type { DomainApproval } from "@/models/monitoring";

export function DomainApprovalsPanel({ domains }: { domains: DomainApproval[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{MONITORING_COPY.domains.title}</CardTitle>
      </CardHeader>
      <BarList
        items={domains.map((domain) => ({
          id: domain.id,
          label: domain.label,
          value: domain.count,
        }))}
      />
    </Card>
  );
}
