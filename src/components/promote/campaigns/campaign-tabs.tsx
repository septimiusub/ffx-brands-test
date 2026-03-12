"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CampaignOverview } from "./campaign-overview";
import { CampaignAdsTab } from "./campaign-ads-tab";
import { CampaignReportsTab } from "./campaign-reports-tab";
import { CampaignSettingsTab } from "./campaign-settings-tab";
import { CampaignHistoryTab } from "./campaign-history-tab";
import type { Campaign, CampaignStatus, AdStatus } from "@/types/promote";

interface CampaignTabsProps {
  campaign: Campaign;
  onAdStatusChange?: (adId: string, status: AdStatus) => void;
  onAddAd?: () => void;
  canEdit?: boolean;
}

export function CampaignTabs({
  campaign,
  onAdStatusChange,
  onAddAd,
  canEdit = false,
}: CampaignTabsProps) {
  return (
    <Tabs defaultValue="overview" className="space-y-6">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="ads">Ads ({campaign.ads.length})</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <CampaignOverview campaign={campaign} />
      </TabsContent>

      <TabsContent value="ads">
        <CampaignAdsTab
          campaign={campaign}
          onAdStatusChange={onAdStatusChange}
          onAddAd={onAddAd}
          canEdit={canEdit}
        />
      </TabsContent>

      <TabsContent value="reports">
        <CampaignReportsTab campaign={campaign} />
      </TabsContent>

      <TabsContent value="settings">
        <CampaignSettingsTab campaign={campaign} />
      </TabsContent>

      <TabsContent value="history">
        <CampaignHistoryTab campaignId={campaign.id} />
      </TabsContent>
    </Tabs>
  );
}
