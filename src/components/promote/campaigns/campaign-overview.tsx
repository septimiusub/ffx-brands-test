"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MetricCard } from "../shared/metric-card";
import { OBJECTIVES, BID_STRATEGIES } from "@/lib/promote-constants";
import type { Campaign } from "@/types/promote";

interface CampaignOverviewProps {
  campaign: Campaign;
}

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatNumber(value: number): string {
  if (value >= 1000000) {
    return (value / 1000000).toFixed(1) + "M";
  }
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + "K";
  }
  return value.toLocaleString();
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function calculateCtr(impressions: number, taps: number): string {
  if (impressions === 0) return "-";
  return ((taps / impressions) * 100).toFixed(2) + "%";
}

export function CampaignOverview({ campaign }: CampaignOverviewProps) {
  const { metrics } = campaign;

  // Calculate budget progress
  const daysRunning = campaign.metrics.byDay.length;
  const totalSpent = metrics.spend;
  const dailyAverage = daysRunning > 0 ? totalSpent / daysRunning : 0;
  const budgetProgress = campaign.totalBudget
    ? (totalSpent / campaign.totalBudget) * 100
    : (dailyAverage / campaign.dailyBudget) * 100;

  return (
    <div className="space-y-6">
      {/* Performance KPIs */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-4">
          PERFORMANCE
        </h3>
        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard label="Impressions" value={formatNumber(metrics.impressions)} />
          <MetricCard label="Taps" value={formatNumber(metrics.taps)} />
          <MetricCard
            label="CTR"
            value={calculateCtr(metrics.impressions, metrics.taps)}
          />
          <MetricCard
            label="Total Spend"
            value={formatCurrency(metrics.spend, campaign.currency)}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Budget Status */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-base">Budget Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Daily Budget</span>
              <span className="font-medium">
                {formatCurrency(campaign.dailyBudget, campaign.currency)}/day
              </span>
            </div>
            {campaign.totalBudget && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Budget</span>
                <span className="font-medium">
                  {formatCurrency(campaign.totalBudget, campaign.currency)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Spent</span>
              <span className="font-medium">
                {formatCurrency(totalSpent, campaign.currency)}
              </span>
            </div>
            <div className="space-y-2">
              <Progress value={Math.min(budgetProgress, 100)} className="h-2" />
              <p className="text-xs text-muted-foreground text-right">
                {Math.round(budgetProgress)}% of{" "}
                {campaign.totalBudget ? "total" : "daily"} budget
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Campaign Details */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-base">Campaign Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <DetailRow
              label="Objective"
              value={OBJECTIVES[campaign.objective].name}
            />
            <DetailRow label="Countries" value={campaign.countries.join(", ")} />
            <DetailRow label="Start Date" value={formatDate(campaign.startDate)} />
            {campaign.endDate && (
              <DetailRow label="End Date" value={formatDate(campaign.endDate)} />
            )}
            <DetailRow label="Ads" value={`${campaign.ads.length} total`} />
            <DetailRow
              label="Bid Strategy"
              value={BID_STRATEGIES[campaign.bidStrategy.type].name}
            />
            <DetailRow
              label="Max Bid"
              value={formatCurrency(campaign.maxBid, campaign.currency)}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
