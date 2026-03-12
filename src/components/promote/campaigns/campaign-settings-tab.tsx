"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OBJECTIVES, BID_STRATEGIES, CHANNELS } from "@/lib/promote-constants";
import type { Campaign } from "@/types/promote";

interface CampaignSettingsTabProps {
  campaign: Campaign;
}

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function CampaignSettingsTab({ campaign }: CampaignSettingsTabProps) {
  const channel = CHANNELS[campaign.channel];
  const objective = OBJECTIVES[campaign.objective];
  const bidStrategy = BID_STRATEGIES[campaign.bidStrategy.type];

  return (
    <div className="space-y-6">
      {/* Campaign Settings */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Campaign Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow label="Campaign Name" value={campaign.name} />
          <SettingRow label="Channel" value={channel.name} />
          <SettingRow label="Objective" value={objective.name} />
          <SettingRow
            label="Countries"
            value={
              <div className="flex flex-wrap gap-1">
                {campaign.countries.map((country) => (
                  <Badge key={country} variant="secondary">
                    {country}
                  </Badge>
                ))}
              </div>
            }
          />
        </CardContent>
      </Card>

      {/* Budget & Schedule */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Budget & Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow
            label="Daily Budget"
            value={`${formatCurrency(campaign.dailyBudget, campaign.currency)}/day`}
          />
          {campaign.totalBudget && (
            <SettingRow
              label="Total Budget"
              value={formatCurrency(campaign.totalBudget, campaign.currency)}
            />
          )}
          <SettingRow label="Start Date" value={formatDate(campaign.startDate)} />
          <SettingRow
            label="End Date"
            value={campaign.endDate ? formatDate(campaign.endDate) : "No end date"}
          />
        </CardContent>
      </Card>

      {/* Targeting */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Targeting</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow
            label="Audience"
            value={
              campaign.targeting.audienceMode === "all"
                ? "All users"
                : "Specific audience"
            }
          />
          {campaign.targeting.audienceMode === "specific" && (
            <>
              {campaign.targeting.devices && (
                <SettingRow
                  label="Devices"
                  value={
                    <div className="flex flex-wrap gap-1">
                      {campaign.targeting.devices.map((device) => (
                        <Badge key={device} variant="outline">
                          {device.toUpperCase()}
                        </Badge>
                      ))}
                    </div>
                  }
                />
              )}
              {campaign.targeting.customerTypes && (
                <SettingRow
                  label="Customer Types"
                  value={
                    <div className="flex flex-wrap gap-1">
                      {campaign.targeting.customerTypes.map((type) => (
                        <Badge key={type} variant="outline">
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </Badge>
                      ))}
                    </div>
                  }
                />
              )}
            </>
          )}
          {campaign.targeting.recipeCategories && campaign.targeting.recipeCategories.length > 0 && (
            <SettingRow
              label="Recipe Categories"
              value={
                <div className="flex flex-wrap gap-1">
                  {campaign.targeting.recipeCategories.map((cat) => (
                    <Badge key={cat} variant="outline">
                      {cat}
                    </Badge>
                  ))}
                </div>
              }
            />
          )}
          {campaign.targeting.ingredientCategories && campaign.targeting.ingredientCategories.length > 0 && (
            <SettingRow
              label="Ingredient Categories"
              value={
                <div className="flex flex-wrap gap-1">
                  {campaign.targeting.ingredientCategories.map((cat) => (
                    <Badge key={cat} variant="outline">
                      {cat}
                    </Badge>
                  ))}
                </div>
              }
            />
          )}
        </CardContent>
      </Card>

      {/* Bidding */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Bidding</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow label="Bid Strategy" value={bidStrategy.name} />
          <SettingRow
            label="Max Bid"
            value={`${formatCurrency(campaign.maxBid, campaign.currency)} per tap`}
          />
        </CardContent>
      </Card>

      {/* Metadata */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Metadata</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow label="Campaign ID" value={campaign.id} />
          <SettingRow label="Created" value={formatDate(campaign.createdAt)} />
          <SettingRow label="Last Updated" value={formatDate(campaign.updatedAt)} />
        </CardContent>
      </Card>
    </div>
  );
}

function SettingRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-start">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-right">{value}</span>
    </div>
  );
}
