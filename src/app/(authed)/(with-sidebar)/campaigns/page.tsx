"use client";

import { useMemo, useState, useEffect } from "react";
import { Plus, Crosshair } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { CampaignTable } from "@/components/promote/campaigns/campaign-table";
import { EmptyState } from "@/components/shared/empty-state";
import { useOrg } from "@/providers/org-provider";
import {
  initializePromoteData,
  getCampaignsByOrg,
  updateCampaign,
  duplicateCampaign,
  deleteCampaign,
} from "@/data/promote-repository";
import { PROMOTE_ROUTES } from "@/lib/promote-constants";
import type { CampaignStatus } from "@/types/promote";

export default function CampaignsPage() {
  const { activeOrg, canCreate, canEdit, canDelete } = useOrg();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    initializePromoteData();
  }, []);

  const campaigns = useMemo(
    () => (activeOrg ? getCampaignsByOrg(activeOrg.id) : []),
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

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaigns"
        description="All campaigns across all channels"
        action={
          canCreate("promotions")
            ? {
                label: "New Campaign",
                icon: Plus,
                href: PROMOTE_ROUTES.newCampaign,
              }
            : undefined
        }
      />

      {campaigns.length === 0 ? (
        <EmptyState
          icon={Crosshair}
          title="No campaigns yet"
          description="Create your first campaign to start promoting across channels."
          action={
            canCreate("promotions")
              ? {
                  label: "Create Campaign",
                  href: PROMOTE_ROUTES.newCampaign,
                }
              : undefined
          }
        />
      ) : (
        <CampaignTable
          campaigns={campaigns}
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
