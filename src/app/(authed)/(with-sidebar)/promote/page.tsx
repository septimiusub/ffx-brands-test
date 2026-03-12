"use client";

import { useMemo, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { HubKpis } from "@/components/promote/hub/hub-kpis";
import { ChannelCards } from "@/components/promote/hub/channel-cards";
import { PerformanceChart } from "@/components/promote/hub/performance-chart";
import { RecentActivity } from "@/components/promote/hub/recent-activity";
import { useOrg } from "@/providers/org-provider";
import {
  initializePromoteData,
  getHubMetrics,
  getActivitiesByOrg,
  getPerformanceChartData,
} from "@/data/promote-repository";
import { PROMOTE_ROUTES } from "@/lib/promote-constants";
import Link from "next/link";

export default function PromoteHubPage() {
  const { activeOrg, canCreate } = useOrg();

  // Initialize promote data on mount
  useEffect(() => {
    initializePromoteData();
  }, []);

  const hubMetrics = useMemo(
    () => (activeOrg ? getHubMetrics(activeOrg.id) : null),
    [activeOrg]
  );

  const activities = useMemo(
    () => (activeOrg ? getActivitiesByOrg(activeOrg.id, 5) : []),
    [activeOrg]
  );

  const chartData = useMemo(
    () => (activeOrg ? getPerformanceChartData(activeOrg.id, 30) : []),
    [activeOrg]
  );

  if (!hubMetrics) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Promote Hub"
        description="Manage your advertising campaigns across all channels"
      >
        {canCreate("promotions") && (
          <Button asChild>
            <Link href={PROMOTE_ROUTES.newCampaign}>
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Link>
          </Button>
        )}
      </PageHeader>

      {/* Top-level KPIs */}
      <HubKpis metrics={hubMetrics} />

      {/* Performance Chart */}
      <PerformanceChart data={chartData} />

      {/* Channel Cards */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Channels</h2>
        <ChannelCards channelMetrics={hubMetrics.byChannel} />
      </div>

      {/* Recent Activity */}
      <RecentActivity activities={activities} />
    </div>
  );
}
