"use client";

import { MetricCard } from "../shared/metric-card";
import type { HubMetrics } from "@/types/promote";

interface HubKpisProps {
  metrics: HubMetrics;
  currency?: string;
}

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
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

export function HubKpis({ metrics, currency = "EUR" }: HubKpisProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <MetricCard
        label="Total Spend"
        value={formatCurrency(metrics.totalSpend, currency)}
        trend={metrics.spendTrend}
        trendLabel="vs last period"
      />
      <MetricCard
        label="Impressions"
        value={formatNumber(metrics.totalImpressions)}
        trend={metrics.impressionsTrend}
        trendLabel="vs last period"
      />
      <MetricCard
        label="Conversions"
        value={formatNumber(metrics.totalConversions)}
        trend={metrics.conversionsTrend}
        trendLabel="vs last period"
      />
    </div>
  );
}
