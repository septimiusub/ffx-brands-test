"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { Plus, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { ChannelKpis } from "@/components/promote/campaigns/channel-kpis";
import { CampaignTable } from "@/components/promote/campaigns/campaign-table";
import { EmptyState } from "@/components/shared/empty-state";
import { useOrg } from "@/providers/org-provider";
import {
  initializePromoteData,
  getCampaignsByChannel,
  updateCampaign,
  duplicateCampaign,
  deleteCampaign,
  getChannelStats,
} from "@/data/promote-repository";
import { CHANNELS, PROMOTE_ROUTES } from "@/lib/promote-constants";
import type { CampaignStatus } from "@/types/promote";

const CHANNEL = "ingredient_ads";

export default function IngredientAdsPage() {
  const { activeOrg, canCreate, canEdit, canDelete } = useOrg();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    initializePromoteData();
  }, []);

  const campaigns = useMemo(
    () => (activeOrg ? getCampaignsByChannel(activeOrg.id, CHANNEL) : []),
    [activeOrg, refreshKey]
  );

  const stats = useMemo(
    () => (activeOrg ? getChannelStats(activeOrg.id, CHANNEL) : null),
    [activeOrg, refreshKey]
  );

  const handleStatusChange = (id: string, status: CampaignStatus) => {
    updateCampaign(id, { status });
    setRefreshKey((k) => k + 1);
  };

  const handleDuplicate = (id: string) => {
    duplicateCampaign(id);
    setRefreshKey((k) => k + 1);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this campaign?")) {
      deleteCampaign(id);
      setRefreshKey((k) => k + 1);
    }
  };

  const channel = CHANNELS[CHANNEL];
  const Icon = channel.icon;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={PROMOTE_ROUTES.hub}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <PageHeader
            title={channel.name}
            description={channel.description}
            action={
              canCreate("promotions")
                ? {
                    label: "New Campaign",
                    icon: Plus,
                    href: PROMOTE_ROUTES.ingredientAds.newCampaign,
                  }
                : undefined
            }
          />
        </div>
      </div>

      {stats && <ChannelKpis stats={stats} />}

      {campaigns.length === 0 ? (
        <EmptyState
          icon={Icon}
          title="No Ingredient Ads campaigns yet"
          description="Create your first Ingredient Ads campaign to show products when users view ingredients."
          action={
            canCreate("promotions")
              ? {
                  label: "Create Campaign",
                  href: PROMOTE_ROUTES.ingredientAds.newCampaign,
                }
              : undefined
          }
        />
      ) : (
        <CampaignTable
          campaigns={campaigns}
          channel={CHANNEL}
          onStatusChange={handleStatusChange}
          onDuplicate={handleDuplicate}
          onDelete={handleDelete}
          canEdit={canEdit("promotions")}
          canDelete={canDelete("promotions")}
        />
      )}
    </div>
  );
}
