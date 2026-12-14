// Controller: the seam between views and data. Swap the mock import for a
// real API/connector call here — pages and views do not change.
import { MY_REQUESTS_COPY } from "@/constants/copy";
import type {
  MyRequestItem,
  MyRequestsData,
  MyRequestsFilterId,
} from "@/models/my-requests";
import type { RequestStatus } from "@/models/governance";
import { MY_REQUESTS } from "@/mocks/my-requests.mock";

const ACTIVE_STATUSES: RequestStatus[] = ["in-review", "pending-approval", "escalated"];
const CLOSED_STATUSES: RequestStatus[] = ["approved", "rejected"];

const FILTER_RULES: Record<MyRequestsFilterId, (item: MyRequestItem) => boolean> = {
  all: () => true,
  action: (item) => item.awaitingYou,
  active: (item) => ACTIVE_STATUSES.includes(item.status),
  closed: (item) => CLOSED_STATUSES.includes(item.status),
};

/**
 * Requests the user is involved in, with what needs their action first
 * (otherwise most recently updated first), plus the list filters.
 */
export async function getMyRequestsData(): Promise<MyRequestsData> {
  const requests = [...MY_REQUESTS].sort(
    (a, b) => Number(b.awaitingYou) - Number(a.awaitingYou)
  );
  const filters = (Object.keys(FILTER_RULES) as MyRequestsFilterId[]).map((id) => ({
    id,
    label: MY_REQUESTS_COPY.filters[id],
    requestIds: requests.filter(FILTER_RULES[id]).map((item) => item.id),
  }));
  return { requests, filters };
}
