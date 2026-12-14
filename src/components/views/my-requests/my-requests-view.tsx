"use client";

import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MY_REQUESTS_COPY } from "@/constants/copy";
import type { MyRequestsData } from "@/models/my-requests";
import { MyRequestsTable } from "./my-requests-table";

/** Filter tabs (with counts) over the requests list. */
export function MyRequestsView({ requests, filters }: MyRequestsData) {
  const byId = new Map(requests.map((item) => [item.id, item]));

  return (
    <Tabs defaultValue={filters[0]?.id} className="gap-4">
      <TabsList variant="line" aria-label={MY_REQUESTS_COPY.filtersLabel}>
        {filters.map((filter) => (
          <TabsTrigger key={filter.id} value={filter.id}>
            {filter.label}
            <span className="tabular-nums font-normal">{filter.requestIds.length}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {filters.map((filter) => {
        const items = filter.requestIds.flatMap((id) => byId.get(id) ?? []);
        return (
          <TabsContent key={filter.id} value={filter.id} className="flex flex-col">
            {items.length > 0 ? (
              <MyRequestsTable requests={items} />
            ) : (
              <Card size="sm">
                <p className="type-caption text-muted-foreground">
                  {MY_REQUESTS_COPY.empty}
                </p>
              </Card>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
