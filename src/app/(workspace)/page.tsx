import { Page } from "@/components/layout/page";
import { SidePanel } from "@/components/shared/side-panel";
import { AskSentinelWorkspace } from "@/components/views/ask-sentinel/ask-sentinel-workspace";
import { AttentionRequired } from "@/components/views/ask-sentinel/attention-required";
import { GovernanceGlance } from "@/components/views/ask-sentinel/governance-glance";
import { MonitoringNote } from "@/components/views/ask-sentinel/monitoring-note";
import { RecentRequests } from "@/components/views/ask-sentinel/recent-requests";
import { HOME_COPY } from "@/constants/copy";
import {
  getAttentionItems,
  getCommonPatterns,
  getCurrentUser,
  getGovernanceStats,
  getMonitoringNote,
  getRecentRequests,
} from "@/controllers";

export default async function AskSentinelPage() {
  const [
    patterns,
    stats,
    recentRequests,
    attentionItems,
    monitoringNote,
    user,
  ] = await Promise.all([
    getCommonPatterns(),
    getGovernanceStats(),
    getRecentRequests(),
    getAttentionItems(),
    getMonitoringNote(),
    getCurrentUser(),
  ]);

  return (
    <Page fill>
      <AskSentinelWorkspace patterns={patterns} firstName={user.firstName} />
      <SidePanel
        title={HOME_COPY.panelTitle}
        sections={[
          {
            id: "attention",
            title: HOME_COPY.panelAttention,
            count: attentionItems.length,
            tone: "attention",
            content: <AttentionRequired items={attentionItems} />,
          },
          {
            id: "glance",
            title: HOME_COPY.panelGlance,
            content: <GovernanceGlance stats={stats} />,
          },
          {
            id: "recent",
            title: HOME_COPY.panelRecent,
            content: <RecentRequests requests={recentRequests} />,
          },
        ]}
        footer={<MonitoringNote note={monitoringNote} />}
      />
    </Page>
  );
}
