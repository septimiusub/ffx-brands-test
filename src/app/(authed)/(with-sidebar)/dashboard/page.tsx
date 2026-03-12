"use client";

import { useEffect, useMemo } from "react";
import {
  Eye,
  MousePointerClick,
  Percent,
  DollarSign,
  Megaphone,
  Package,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { OnboardingChecklist } from "@/components/dashboard/onboarding-checklist";
import { useOrg } from "@/providers/org-provider";
import { initializePromoteData } from "@/data/promote-repository";
import {
  getProductsByOrg,
  getPromotionsByOrg,
} from "@/data/repository";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
}

function KpiCard({ title, value, icon: Icon, trend }: KpiCardProps) {
  return (
    <Card variant="glass-subtle">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-1">{trend}</p>
        )}
      </CardContent>
    </Card>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function DashboardPage() {
  const { activeOrg } = useOrg();

  useEffect(() => {
    initializePromoteData();
  }, []);

  const products = useMemo(
    () => (activeOrg ? getProductsByOrg(activeOrg.id) : []),
    [activeOrg]
  );

  const promotions = useMemo(
    () => (activeOrg ? getPromotionsByOrg(activeOrg.id) : []),
    [activeOrg]
  );

  const activePromotions = promotions.filter((p) => p.status === "active");

  // Aggregate metrics from all promotions
  const totalMetrics = useMemo(() => {
    return promotions.reduce(
      (acc, promo) => ({
        impressions: acc.impressions + promo.metrics.impressions,
        taps: acc.taps + promo.metrics.taps,
        conversions: acc.conversions + promo.metrics.conversions,
        spend: acc.spend + promo.metrics.spend,
      }),
      { impressions: 0, taps: 0, conversions: 0, spend: 0 }
    );
  }, [promotions]);

  const ctr =
    totalMetrics.impressions > 0
      ? ((totalMetrics.taps / totalMetrics.impressions) * 100).toFixed(2)
      : "0.00";

  // Aggregate daily metrics for chart
  const chartData = useMemo(() => {
    const dailyMap = new Map<string, { impressions: number; taps: number; spend: number }>();

    promotions.forEach((promo) => {
      promo.metrics.byDay.forEach((day) => {
        const existing = dailyMap.get(day.date) || { impressions: 0, taps: 0, spend: 0 };
        dailyMap.set(day.date, {
          impressions: existing.impressions + day.impressions,
          taps: existing.taps + day.taps,
          spend: existing.spend + day.spend,
        });
      });
    });

    return Array.from(dailyMap.entries())
      .map(([date, metrics]) => ({
        date,
        ...metrics,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [promotions]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Overview for ${activeOrg?.name}`}
      />

      {activeOrg && <OnboardingChecklist org={activeOrg} />}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Impressions"
          value={formatNumber(totalMetrics.impressions)}
          icon={Eye}
        />
        <KpiCard
          title="Taps"
          value={formatNumber(totalMetrics.taps)}
          icon={MousePointerClick}
        />
        <KpiCard
          title="CTR"
          value={`${ctr}%`}
          icon={Percent}
        />
        <KpiCard
          title="Spend"
          value={formatCurrency(totalMetrics.spend)}
          icon={DollarSign}
        />
        <KpiCard
          title="Active Promotions"
          value={activePromotions.length}
          icon={Megaphone}
        />
        <KpiCard
          title="Products"
          value={products.length}
          icon={Package}
        />
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData.length > 0 ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => {
                      const date = new Date(value);
                      return `${date.getMonth() + 1}/${date.getDate()}`;
                    }}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--glass-bg-heavy)",
                      backdropFilter: "blur(var(--glass-blur))",
                      border: "1px solid var(--glass-border-light)",
                      borderRadius: "var(--radius)",
                      boxShadow: "var(--glass-shadow)",
                    }}
                    labelFormatter={(value) => {
                      return new Date(value).toLocaleDateString();
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="impressions"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                    name="Impressions"
                  />
                  <Line
                    type="monotone"
                    dataKey="taps"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    dot={false}
                    name="Taps"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[300px] items-center justify-center text-muted-foreground">
              No performance data available yet
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
