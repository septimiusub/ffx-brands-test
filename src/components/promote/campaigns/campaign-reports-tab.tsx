"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Download } from "lucide-react";
import { track } from "@/lib/analytics";
import { DATE_RANGE_PRESETS } from "@/lib/promote-constants";
import { MetricCard } from "../shared/metric-card";
import {
  calculateCTR,
  calculateCPA,
  calculateBudgetUtilization,
  calculateAvgDailySpend,
  calculatePeriodComparison,
  formatPercentage,
} from "@/lib/metric-utils";
import { formatCurrency as formatCurrencyImported } from "@/lib/currency";
import type { Campaign, DateRangePreset } from "@/types/promote";

interface CampaignReportsTabProps {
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
    month: "short",
    day: "numeric",
  });
}

function calculateCtr(impressions: number, taps: number): string {
  if (impressions === 0) return "-";
  return ((taps / impressions) * 100).toFixed(2) + "%";
}

export function CampaignReportsTab({ campaign }: CampaignReportsTabProps) {
  const [dateRange, setDateRange] = useState<DateRangePreset>("30d");

  // Filter chart data by date range
  const filteredByDay = useMemo(() => {
    const days = DATE_RANGE_PRESETS[dateRange]?.days;
    if (!days) return campaign.metrics.byDay;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return campaign.metrics.byDay.filter(
      (d) => new Date(d.date) >= cutoffDate
    );
  }, [campaign.metrics.byDay, dateRange]);

  const chartData = filteredByDay.map((day) => ({
    ...day,
    dateFormatted: formatDate(day.date),
  }));

  // Derived metrics
  const ctr = calculateCTR(campaign.metrics.impressions, campaign.metrics.taps);
  const cpa = calculateCPA(campaign.metrics.spend, campaign.metrics.conversions);
  const budgetUtil = calculateBudgetUtilization(campaign);
  const avgDailySpend = calculateAvgDailySpend(campaign);
  const spendComparison = calculatePeriodComparison(campaign.metrics.byDay, "spend", 7);
  const impressionComparison = calculatePeriodComparison(campaign.metrics.byDay, "impressions", 7);

  useEffect(() => {
    track("report_viewed", { campaignId: campaign.id, campaignName: campaign.name });
  }, [campaign.id, campaign.name]);

  const handleExportCsv = () => {
    track("report_exported", { campaignId: campaign.id, format: "csv" });
    const headers = ["Date", "Impressions", "Taps", "CTR", "Spend"];
    const rows = campaign.metrics.byDay.map((day) => [
      day.date,
      day.impressions.toString(),
      day.taps.toString(),
      calculateCtr(day.impressions, day.taps),
      day.spend.toFixed(2),
    ]);

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n"
    );

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${campaign.name.replace(/\s+/g, "_")}_report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Select
          value={dateRange}
          onValueChange={(v) => setDateRange(v as DateRangePreset)}
        >
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(DATE_RANGE_PRESETS)
              .filter(([key]) => key !== "custom")
              .map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.label}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>

        <Button variant="outline" onClick={handleExportCsv}>
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard
          label="CTR"
          value={formatPercentage(ctr)}
          trend={impressionComparison.changePercent ? Math.round(impressionComparison.changePercent) : undefined}
          trendLabel="vs prev period"
        />
        <MetricCard
          label="CPA"
          value={cpa > 0 ? formatCurrencyImported(cpa, campaign.currency) : "\u2014"}
        />
        <MetricCard
          label="Budget Used"
          value={formatPercentage(Math.min(budgetUtil, 100), 0)}
        />
        <MetricCard
          label="Avg Daily Spend"
          value={formatCurrencyImported(avgDailySpend, campaign.currency)}
          trend={spendComparison.changePercent ? Math.round(spendComparison.changePercent) : undefined}
          trendLabel="vs prev period"
        />
      </div>

      {/* Performance Chart */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-base">Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="dateFormatted"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    width={60}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--glass-bg-heavy)",
                      backdropFilter: "blur(var(--glass-blur))",
                      border: "1px solid var(--glass-border-light)",
                      borderRadius: "6px",
                      boxShadow: "var(--glass-shadow)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="impressions"
                    name="Impressions"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="taps"
                    name="Taps"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                No data available
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ad Breakdown */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Breakdown by Ad</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ad Name</TableHead>
                <TableHead className="text-right">Impressions</TableHead>
                <TableHead className="text-right">Taps</TableHead>
                <TableHead className="text-right">CTR</TableHead>
                <TableHead className="text-right">Spend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaign.ads.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center text-muted-foreground"
                  >
                    No ads in this campaign
                  </TableCell>
                </TableRow>
              ) : (
                campaign.ads.map((ad) => (
                  <TableRow key={ad.id}>
                    <TableCell className="font-medium">{ad.name}</TableCell>
                    <TableCell className="text-right">
                      {ad.metrics.impressions.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {ad.metrics.taps.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {calculateCtr(ad.metrics.impressions, ad.metrics.taps)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(ad.metrics.spend, campaign.currency)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Daily Breakdown */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Daily Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-h-[400px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Impressions</TableHead>
                  <TableHead className="text-right">Taps</TableHead>
                  <TableHead className="text-right">CTR</TableHead>
                  <TableHead className="text-right">Spend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaign.metrics.byDay.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground"
                    >
                      No daily data available
                    </TableCell>
                  </TableRow>
                ) : (
                  [...campaign.metrics.byDay]
                    .reverse()
                    .map((day) => (
                      <TableRow key={day.date}>
                        <TableCell className="font-medium">
                          {formatDate(day.date)}
                        </TableCell>
                        <TableCell className="text-right">
                          {day.impressions.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {day.taps.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          {calculateCtr(day.impressions, day.taps)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(day.spend, campaign.currency)}
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
