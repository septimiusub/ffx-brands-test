"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CAMPAIGN_STATUSES, AD_STATUSES } from "@/lib/promote-constants";
import type { CampaignStatus, AdStatus } from "@/types/promote";

interface CampaignStatusBadgeProps {
  status: CampaignStatus;
  className?: string;
}

export function CampaignStatusBadge({ status, className }: CampaignStatusBadgeProps) {
  const config = CAMPAIGN_STATUSES[status];

  return (
    <Badge
      variant="secondary"
      className={cn(config.bgColor, config.color, "border-0", className)}
    >
      {config.label}
    </Badge>
  );
}

interface AdStatusBadgeProps {
  status: AdStatus;
  className?: string;
}

export function AdStatusBadge({ status, className }: AdStatusBadgeProps) {
  const config = AD_STATUSES[status];

  return (
    <Badge
      variant="secondary"
      className={cn(config.bgColor, config.color, "border-0", className)}
    >
      {config.label}
    </Badge>
  );
}
