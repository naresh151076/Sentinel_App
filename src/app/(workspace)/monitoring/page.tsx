import { Page, PageHeader } from "@/components/layout/page";
import { AlertsPanel } from "@/components/views/monitoring/alerts-panel";
import { DomainApprovalsPanel } from "@/components/views/monitoring/domain-approvals-panel";
import { MonitoringStats } from "@/components/views/monitoring/monitoring-stats";
import { MonitoringToolbar } from "@/components/views/monitoring/monitoring-toolbar";
import { WorkflowPanel } from "@/components/views/monitoring/workflow-panel";
import { MONITORING_COPY } from "@/constants/copy";
import {
  getDomainApprovals,
  getMonitoringAlerts,
  getMonitoringPipeline,
  getMonitoringStats,
} from "@/controllers";

/**
 * Control tower. KPIs first, then what needs action.
 *   phone/tablet: alerts full width, domains + workflow below (2-up from md)
 *   2xl+:         alerts take 2 of 3 columns; domains + workflow stack beside
 *                 them, so everything sits above the fold on big screens
 */
export default async function MonitoringPage() {
  const [stats, alerts, domains, pipeline] = await Promise.all([
    getMonitoringStats(),
    getMonitoringAlerts(),
    getDomainApprovals(),
    getMonitoringPipeline(),
  ]);

  return (
    <Page>
      <PageHeader
        title={MONITORING_COPY.title}
        actions={
          <MonitoringToolbar domains={domains.map((domain) => domain.label)} />
        }
      />
      <MonitoringStats stats={stats} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
        <AlertsPanel alerts={alerts} className="md:col-span-2 2xl:row-span-2" />
        <DomainApprovalsPanel domains={domains} />
        <WorkflowPanel pipeline={pipeline} />
      </div>
    </Page>
  );
}
