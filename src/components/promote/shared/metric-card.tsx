"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  className?: string;
}

export function MetricCard({ label, value, trend, trendLabel, className }: MetricCardProps) {
  const getTrendIcon = () => {
    if (trend === undefined || trend === 0) return <Minus className="h-3 w-3" />;
    return trend > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />;
  };

  const getTrendColor = () => {
    if (trend === undefined || trend === 0) return "text-muted-foreground";
    return trend > 0 ? "text-green-600" : "text-red-600";
  };

  return (
    <Card variant="glass-subtle" className={cn("", className)}>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
        {trend !== undefined && (
          <div className={cn("flex items-center gap-1 mt-1 text-xs", getTrendColor())}>
            {getTrendIcon()}
            <span>{trend > 0 ? "+" : ""}{trend}%</span>
            {trendLabel && <span className="text-muted-foreground">{trendLabel}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Compact version for inline display
interface MetricInlineProps {
  label: string;
  value: string | number;
  className?: string;
}

export function MetricInline({ label, value, className }: MetricInlineProps) {
  return (
    <div className={cn("", className)}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}
