"use client";

import { useEffect } from "react";
import { CampaignWizard } from "@/components/promote/wizard/campaign-wizard";
import { useOrg } from "@/providers/org-provider";
import { initializePromoteData } from "@/data/promote-repository";

const CHANNEL = "ingredient_ads";

export default function NewIngredientAdsCampaignPage() {
  const { activeOrg, canCreate } = useOrg();

  useEffect(() => {
    initializePromoteData();
  }, []);

  if (!activeOrg) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!canCreate("promotions")) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">
          You don&apos;t have permission to create campaigns.
        </p>
      </div>
    );
  }

  return <CampaignWizard channel={CHANNEL} orgId={activeOrg.id} />;
}
