"use client";

import { Card, CardContent } from "@/components/ui/card";

interface ChannelKpisProps {
  stats: {
    activeCampaigns: number;
    totalSpend: number;
    impressions: number;
    taps: number;
  };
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

function calculateCtr(impressions: number, taps: number): string {
  if (impressions === 0) return "-";
  return ((taps / impressions) * 100).toFixed(2) + "%";
}

export function ChannelKpis({ stats, currency = "EUR" }: ChannelKpisProps) {
  const kpis = [
    { label: "Active Campaigns", value: stats.activeCampaigns.toString() },
    { label: "Total Spend", value: formatCurrency(stats.totalSpend, currency) },
    { label: "Impressions", value: formatNumber(stats.impressions) },
    { label: "Avg CTR", value: calculateCtr(stats.impressions, stats.taps) },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.label} variant="glass-subtle">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
            <p className="text-2xl font-bold mt-1">{kpi.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
