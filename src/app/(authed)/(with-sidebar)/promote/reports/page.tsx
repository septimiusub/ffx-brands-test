"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Download, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  BarChart,
  Bar,
} from "recharts";
import { PageHeader } from "@/components/shared/page-header";
import { ChannelBadge } from "@/components/promote/shared/channel-badge";
import { MetricCard } from "@/components/promote/shared/metric-card";
import { useOrg } from "@/providers/org-provider";
import {
  initializePromoteData,
  getCampaignsByOrg,
  getHubMetrics,
  getPerformanceChartData,
} from "@/data/promote-repository";
import { PROMOTE_ROUTES, CHANNELS, DATE_RANGE_PRESETS } from "@/lib/promote-constants";
import type { AdChannel, DateRangePreset, Campaign } from "@/types/promote";

type ChannelFilter = "all" | AdChannel;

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

export default function ReportsPage() {
  const { activeOrg } = useOrg();
  const [dateRange, setDateRange] = useState<DateRangePreset>("30d");
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>("all");

  useEffect(() => {
    initializePromoteData();
  }, []);

  const campaigns = useMemo(
    () => (activeOrg ? getCampaignsByOrg(activeOrg.id) : []),
    [activeOrg]
  );

  const hubMetrics = useMemo(
    () => (activeOrg ? getHubMetrics(activeOrg.id) : null),
    [activeOrg]
  );

  const chartData = useMemo(
    () => (activeOrg ? getPerformanceChartData(activeOrg.id, 30) : []),
    [activeOrg]
  );

  const filteredCampaigns = useMemo(() => {
    if (channelFilter === "all") return campaigns;
    return campaigns.filter((c) => c.channel === channelFilter);
  }, [campaigns, channelFilter]);

  const channelBreakdown = useMemo(() => {
    return Object.entries(CHANNELS).map(([key, config]) => {
      const channelCampaigns = campaigns.filter((c) => c.channel === key);
      return {
        channel: key as AdChannel,
        name: config.name,
        campaigns: channelCampaigns.length,
        impressions: channelCampaigns.reduce(
          (sum, c) => sum + c.metrics.impressions,
          0
        ),
        taps: channelCampaigns.reduce((sum, c) => sum + c.metrics.taps, 0),
        spend: channelCampaigns.reduce((sum, c) => sum + c.metrics.spend, 0),
      };
    });
  }, [campaigns]);

  const handleExportCsv = () => {
    const headers = [
      "Campaign",
      "Channel",
      "Status",
      "Impressions",
      "Taps",
      "CTR",
      "Conversions",
      "Spend",
    ];
    const rows = filteredCampaigns.map((c) => [
      c.name,
      CHANNELS[c.channel].name,
      c.status,
      c.metrics.impressions.toString(),
      c.metrics.taps.toString(),
      calculateCtr(c.metrics.impressions, c.metrics.taps),
      c.metrics.conversions.toString(),
      c.metrics.spend.toFixed(2),
    ]);

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n"
    );

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "promote_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!hubMetrics) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const formattedChartData = chartData.map((d) => ({
    ...d,
    dateFormatted: formatDate(d.date),
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={PROMOTE_ROUTES.hub}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <PageHeader
            title="Reports"
            description="Cross-channel performance analytics"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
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

          <Select
            value={channelFilter}
            onValueChange={(v) => setChannelFilter(v as ChannelFilter)}
          >
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Channels</SelectItem>
              {Object.entries(CHANNELS).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button variant="outline" onClick={handleExportCsv}>
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard
          label="Total Spend"
          value={formatCurrency(hubMetrics.totalSpend)}
        />
        <MetricCard
          label="Impressions"
          value={formatNumber(hubMetrics.totalImpressions)}
        />
        <MetricCard
          label="Conversions"
          value={formatNumber(hubMetrics.totalConversions)}
        />
        <MetricCard label="Active Campaigns" value={campaigns.filter((c) => c.status === "active").length.toString()} />
      </div>

      {/* Performance Chart */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-base">Performance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            {formattedChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={formattedChartData}>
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
                      boxShadow: "var(--glass-shadow)",
                      borderRadius: "6px",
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
                  />
                  <Line
                    type="monotone"
                    dataKey="taps"
                    name="Taps"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="spend"
                    name="Spend"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <BarChart3 className="h-8 w-8 mr-2" />
                No data available
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Channel Breakdown */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-base">Channel Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  width={120}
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
                <Bar dataKey="impressions" name="Impressions" fill="#3b82f6" />
                <Bar dataKey="taps" name="Taps" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Campaign Table */}
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-base">Campaign Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead className="text-right">Impressions</TableHead>
                <TableHead className="text-right">Taps</TableHead>
                <TableHead className="text-right">CTR</TableHead>
                <TableHead className="text-right">Conversions</TableHead>
                <TableHead className="text-right">Spend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCampaigns.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center text-muted-foreground"
                  >
                    No campaigns found
                  </TableCell>
                </TableRow>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell className="font-medium">{campaign.name}</TableCell>
                    <TableCell>
                      <ChannelBadge channel={campaign.channel} />
                    </TableCell>
                    <TableCell className="text-right">
                      {campaign.metrics.impressions.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {campaign.metrics.taps.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {calculateCtr(
                        campaign.metrics.impressions,
                        campaign.metrics.taps
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {campaign.metrics.conversions.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(campaign.metrics.spend, campaign.currency)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
