import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { DataField, DataFieldGrid } from "@/components/ui/data-field";
import { ASSESSMENT_COPY } from "@/constants/copy";
import type { KeyEvidenceItem } from "@/models/assessment";

export function KeyEvidenceCard({ items }: { items: KeyEvidenceItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{ASSESSMENT_COPY.keyEvidence}</CardTitle>
      </CardHeader>
      <DataFieldGrid columns={1} className="sm:grid-cols-2">
        {items.map((item) => (
          <DataField key={item.id} label={item.label} value={item.sublabel} />
        ))}
      </DataFieldGrid>
    </Card>
  );
}
