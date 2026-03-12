"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ChefHat, Package, Image as ImageIcon } from "lucide-react";
import { CHANNELS, BID_STRATEGIES, PRODUCT_PLACEMENTS } from "@/lib/promote-constants";
import { estimateReach, formatReach } from "@/lib/reach-estimator";
import type { CampaignFormData, AdChannel, Creative } from "@/types/promote";

interface StepConfirmationProps {
  formData: CampaignFormData;
  channel: AdChannel;
}

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function StepConfirmation({ formData, channel }: StepConfirmationProps) {
  const channelConfig = CHANNELS[channel];
  const bidStrategy = BID_STRATEGIES[formData.bidStrategy.type];

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-medium">Review Your Campaign</h3>
        <p className="text-sm text-muted-foreground">
          Please review the details before submitting
        </p>
      </div>

      {/* Campaign Details */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            Campaign Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ReviewItem label="Name" value={formData.name} />
          <ReviewItem label="Channel" value={channelConfig.name} />
          <ReviewItem
            label="Countries"
            value={formData.countries.join(", ")}
          />
          <ReviewItem
            label="Budget"
            value={
              formData.totalBudget
                ? `${formatCurrency(formData.dailyBudget, formData.currency)}/day (${formatCurrency(formData.totalBudget, formData.currency)} total)`
                : `${formatCurrency(formData.dailyBudget, formData.currency)}/day`
            }
          />
          <ReviewItem
            label="Schedule"
            value={
              formData.endDate
                ? `${formatDate(formData.startDate)} - ${formatDate(formData.endDate)}`
                : `Starting ${formatDate(formData.startDate)}`
            }
          />
        </CardContent>
      </Card>

      {/* Targeting */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            Targeting
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ReviewItem
            label="Audience"
            value={
              formData.targeting.audienceMode === "all"
                ? "All users"
                : "Specific audience"
            }
          />
          {formData.targeting.audienceMode === "specific" && (
            <>
              {formData.targeting.devices && (
                <ReviewItem
                  label="Devices"
                  value={formData.targeting.devices
                    .map((d) => d.toUpperCase())
                    .join(", ")}
                />
              )}
              {formData.targeting.customerTypes && (
                <ReviewItem
                  label="Customers"
                  value={formData.targeting.customerTypes
                    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
                    .join(", ")}
                />
              )}
            </>
          )}
          <ReviewItem label="Bid Strategy" value={bidStrategy.name} />
          {formData.bidStrategy.type === "manual_cpt" && (
            <ReviewItem
              label="Max Bid"
              value={`${formatCurrency(formData.maxBid, formData.currency)} per tap`}
            />
          )}
        </CardContent>
      </Card>

      {/* Ads */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Check className="h-4 w-4 text-green-500" />
            Ads ({formData.ads.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {formData.ads.map((ad, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-muted rounded-lg"
              >
                <CreativeIcon creative={ad.creative} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{ad.name}</p>
                  <CreativeDetails creative={ad.creative} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground mb-2">
          After submission, your campaign will be reviewed by our team before
          going live. This typically takes 1-2 business days.
        </p>
        <p className="text-sm font-medium">
          Estimated daily reach: {formatReach(estimateReach(formData.countries, formData.targeting, channel))} impressions
        </p>
      </div>
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function CreativeIcon({ creative }: { creative: Creative }) {
  const iconClass = "h-8 w-8 p-1.5 rounded bg-background";

  switch (creative.kind) {
    case "recipe":
      return <ChefHat className={iconClass} />;
    case "product":
      return <Package className={iconClass} />;
    case "banner":
      return <ImageIcon className={iconClass} />;
  }
}

function CreativeDetails({ creative }: { creative: Creative }) {
  switch (creative.kind) {
    case "recipe":
      return (
        <p className="text-xs text-muted-foreground">
          Recipe Ad
          {creative.headline && ` - "${creative.headline}"`}
        </p>
      );
    case "product":
      return (
        <p className="text-xs text-muted-foreground">
          {PRODUCT_PLACEMENTS[creative.placement].name}
          {creative.copy && ` - "${creative.copy}"`}
        </p>
      );
    case "banner":
      return (
        <p className="text-xs text-muted-foreground">
          Banner - CTA: {creative.cta}
        </p>
      );
  }
}
