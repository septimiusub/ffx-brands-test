"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  MoreHorizontal,
  Pause,
  Play,
  Pencil,
  Trash2,
  ChefHat,
  Package,
  Image as ImageIcon,
} from "lucide-react";
import { AdStatusBadge } from "../shared/campaign-status-badge";
import { AdPreviewDialog } from "../shared/ad-preview";
import { PRODUCT_PLACEMENTS } from "@/lib/promote-constants";
import type { Campaign, Ad, AdStatus, Creative } from "@/types/promote";

interface CampaignAdsTabProps {
  campaign: Campaign;
  onAdStatusChange?: (adId: string, status: AdStatus) => void;
  onAddAd?: () => void;
  canEdit?: boolean;
}

function formatNumber(value: number): string {
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + "K";
  }
  return value.toLocaleString();
}

function calculateCtr(impressions: number, taps: number): string {
  if (impressions === 0) return "-";
  return ((taps / impressions) * 100).toFixed(2) + "%";
}

export function CampaignAdsTab({
  campaign,
  onAdStatusChange,
  onAddAd,
  canEdit = false,
}: CampaignAdsTabProps) {
  if (campaign.ads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
          <Plus className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="font-semibold mb-2">No ads yet</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add ads to this campaign to start promoting
        </p>
        {canEdit && (
          <Button onClick={onAddAd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Ad
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">
          ADS ({campaign.ads.length})
        </h3>
        {canEdit && (
          <Button variant="outline" size="sm" onClick={onAddAd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Ad
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {campaign.ads.map((ad) => (
          <AdCard
            key={ad.id}
            ad={ad}
            onStatusChange={onAdStatusChange}
            canEdit={canEdit}
          />
        ))}
      </div>
    </div>
  );
}

interface AdCardProps {
  ad: Ad;
  onStatusChange?: (adId: string, status: AdStatus) => void;
  canEdit?: boolean;
}

function AdCard({ ad, onStatusChange, canEdit }: AdCardProps) {
  return (
    <Card variant="glass-subtle">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <CreativeIcon creative={ad.creative} />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium truncate">{ad.name}</h4>
              <AdStatusBadge status={ad.status} />
            </div>
            <CreativeDetails creative={ad.creative} />
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="text-right">
              <p className="text-muted-foreground">Impressions</p>
              <p className="font-medium">{formatNumber(ad.metrics.impressions)}</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">Taps</p>
              <p className="font-medium">{formatNumber(ad.metrics.taps)}</p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground">CTR</p>
              <p className="font-medium">
                {calculateCtr(ad.metrics.impressions, ad.metrics.taps)}
              </p>
            </div>

            <AdPreviewDialog ad={ad} />

            {canEdit && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {ad.status === "active" && (
                    <DropdownMenuItem
                      onClick={() => onStatusChange?.(ad.id, "paused")}
                    >
                      <Pause className="mr-2 h-4 w-4" />
                      Pause
                    </DropdownMenuItem>
                  )}
                  {ad.status === "paused" && (
                    <DropdownMenuItem
                      onClick={() => onStatusChange?.(ad.id, "active")}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Resume
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CreativeIcon({ creative }: { creative: Creative }) {
  const iconClass =
    "h-10 w-10 rounded-lg bg-muted flex items-center justify-center";

  switch (creative.kind) {
    case "recipe":
      return (
        <div className={iconClass}>
          <ChefHat className="h-5 w-5 text-orange-500" />
        </div>
      );
    case "product":
      return (
        <div className={iconClass}>
          <Package className="h-5 w-5 text-green-500" />
        </div>
      );
    case "banner":
      return (
        <div className={iconClass}>
          <ImageIcon className="h-5 w-5 text-purple-500" />
        </div>
      );
  }
}

function CreativeDetails({ creative }: { creative: Creative }) {
  switch (creative.kind) {
    case "recipe":
      return (
        <p className="text-sm text-muted-foreground">
          Recipe Ad
          {creative.headline && ` • "${creative.headline}"`}
        </p>
      );
    case "product":
      return (
        <p className="text-sm text-muted-foreground">
          {PRODUCT_PLACEMENTS[creative.placement].name}
          {creative.copy && ` • "${creative.copy}"`}
        </p>
      );
    case "banner":
      return (
        <p className="text-sm text-muted-foreground">
          Banner • CTA: {creative.cta}
        </p>
      );
  }
}
