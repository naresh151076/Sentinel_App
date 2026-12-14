import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/layout/page";
import { MyRequestsView } from "@/components/views/my-requests/my-requests-view";
import { MY_REQUESTS_COPY } from "@/constants/copy";
import { ROUTES } from "@/constants/routes";
import { getMyRequestsData } from "@/controllers";

export default async function MyRequestsPage() {
  const data = await getMyRequestsData();

  return (
    <Page>
      <PageHeader
        title={MY_REQUESTS_COPY.title}
        actions={
          <Button asChild>
            <Link href={ROUTES.newRequest}>
              <Plus />
              {MY_REQUESTS_COPY.newRequest}
            </Link>
          </Button>
        }
      />
      <MyRequestsView requests={data.requests} filters={data.filters} />
    </Page>
  );
}
