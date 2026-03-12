"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { CampaignDetailHeader } from "@/components/promote/campaigns/campaign-detail-header";
import { CampaignTabs } from "@/components/promote/campaigns/campaign-tabs";
import { useOrg } from "@/providers/org-provider";
import {
  initializePromoteData,
  getCampaignById,
  updateCampaign,
  updateAd,
  duplicateCampaign,
  deleteCampaign,
} from "@/data/promote-repository";
import { PROMOTE_ROUTES } from "@/lib/promote-constants";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { RejectionNotice } from "@/components/promote/campaigns/rejection-notice";
import type { CampaignStatus, AdStatus } from "@/types/promote";

export default function IngredientAdsCampaignDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { canEdit, canDelete } = useOrg();
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    initializePromoteData();
  }, []);

  const campaignId = params.campaignId as string;

  const campaign = useMemo(
    () => getCampaignById(campaignId),
    [campaignId, refreshKey]
  );

  if (!campaign) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Campaign not found</p>
      </div>
    );
  }

  const handleStatusChange = (status: CampaignStatus) => {
    if (status === "rejected") {
      updateCampaign(campaignId, {
        status,
        rejectionReason: "Ad creative does not meet our content guidelines. Please review the ad copy and images.",
        rejectedAt: new Date().toISOString(),
      });
    } else {
      updateCampaign(campaignId, { status });
    }
    setRefreshKey((k) => k + 1);
  };

  const handleAdStatusChange = (adId: string, status: AdStatus) => {
    updateAd(campaignId, adId, { status });
    setRefreshKey((k) => k + 1);
  };

  const handleDuplicate = () => {
    const newCampaign = duplicateCampaign(campaignId);
    if (newCampaign) {
      router.push(PROMOTE_ROUTES.ingredientAds.campaign(newCampaign.id));
    }
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    deleteCampaign(campaignId);
    router.push(PROMOTE_ROUTES.ingredientAds.dashboard);
  };

  return (
    <div className="space-y-6">
      <CampaignDetailHeader
        campaign={campaign}
        backHref={PROMOTE_ROUTES.ingredientAds.dashboard}
        editHref={PROMOTE_ROUTES.ingredientAds.editCampaign(campaignId)}
        onStatusChange={handleStatusChange}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        canEdit={canEdit("promotions")}
        canDelete={canDelete("promotions")}
      />

      <RejectionNotice
        campaign={campaign}
        editHref={PROMOTE_ROUTES.ingredientAds.editCampaign(campaignId)}
      />

      <CampaignTabs
        campaign={campaign}
        onAdStatusChange={handleAdStatusChange}
        canEdit={canEdit("promotions")}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Campaign"
        description="Are you sure you want to delete this campaign? This action cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
      />
    </div>
  );
}
