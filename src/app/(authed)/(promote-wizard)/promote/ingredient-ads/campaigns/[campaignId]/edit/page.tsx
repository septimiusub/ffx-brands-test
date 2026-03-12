"use client";

import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { CampaignWizard } from "@/components/promote/wizard/campaign-wizard";
import { useOrg } from "@/providers/org-provider";
import { initializePromoteData, getCampaignById } from "@/data/promote-repository";

export default function EditIngredientAdsCampaignPage() {
  const params = useParams();
  const { activeOrg, canEdit } = useOrg();

  useEffect(() => {
    initializePromoteData();
  }, []);

  const campaignId = params.campaignId as string;
  const campaign = useMemo(() => getCampaignById(campaignId), [campaignId]);

  if (!campaign) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Campaign not found</p>
      </div>
    );
  }

  if (!canEdit("promotions")) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">You don&apos;t have permission to edit campaigns.</p>
      </div>
    );
  }

  return (
    <CampaignWizard
      channel={campaign.channel}
      orgId={campaign.orgId}
      mode="edit"
      initialCampaign={campaign}
    />
  );
}
