"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

interface ChartDataPoint {
  date: string;
  impressions: number;
  taps: number;
  spend: number;
}

interface PerformanceChartProps {
  data: ChartDataPoint[];
}

type MetricKey = "impressions" | "taps" | "spend";

const METRICS: { key: MetricKey; label: string; color: string }[] = [
  { key: "impressions", label: "Impressions", color: "#3b82f6" },
  { key: "taps", label: "Taps", color: "#10b981" },
  { key: "spend", label: "Spend", color: "#f59e0b" },
];

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatTooltipValue(value: number, metric: MetricKey): string {
  if (metric === "spend") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 2,
    }).format(value);
  }
  return value.toLocaleString();
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  const [visibleMetrics, setVisibleMetrics] = useState<Set<MetricKey>>(
    new Set(["impressions", "taps"])
  );

  const toggleMetric = (metric: MetricKey) => {
    const newSet = new Set(visibleMetrics);
    if (newSet.has(metric)) {
      if (newSet.size > 1) {
        newSet.delete(metric);
      }
    } else {
      newSet.add(metric);
    }
    setVisibleMetrics(newSet);
  };

  const formattedData = data.map((d) => ({
    ...d,
    dateFormatted: formatDate(d.date),
  }));

  return (
    <Card variant="glass">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Performance</CardTitle>
        <Tabs defaultValue="all">
          <TabsList className="h-8">
            {METRICS.map((metric) => (
              <TabsTrigger
                key={metric.key}
                value={metric.key}
                className="text-xs px-2 h-6"
                data-state={visibleMetrics.has(metric.key) ? "active" : "inactive"}
                onClick={() => toggleMetric(metric.key)}
              >
                <span
                  className="w-2 h-2 rounded-full mr-1"
                  style={{ backgroundColor: metric.color }}
                />
                {metric.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={formattedData}>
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
                  formatter={(value: number, name: string) => {
                    const metric = METRICS.find((m) => m.label === name);
                    return [
                      formatTooltipValue(value, metric?.key || "impressions"),
                      name,
                    ];
                  }}
                />
                <Legend />
                {METRICS.filter((m) => visibleMetrics.has(m.key)).map((metric) => (
                  <Line
                    key={metric.key}
                    type="monotone"
                    dataKey={metric.key}
                    name={metric.label}
                    stroke={metric.color}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                ))}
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
  );
}
