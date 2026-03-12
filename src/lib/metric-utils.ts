import type { Campaign, DayMetrics } from "@/types/promote";

export function calculateCTR(impressions: number, taps: number): number {
  if (impressions === 0) return 0;
  return (taps / impressions) * 100;
}

export function calculateCPA(spend: number, conversions: number): number {
  if (conversions === 0) return 0;
  return spend / conversions;
}

export function calculateBudgetUtilization(campaign: Campaign): number {
  const { metrics, totalBudget, dailyBudget } = campaign;
  if (totalBudget && totalBudget > 0) {
    return (metrics.spend / totalBudget) * 100;
  }
  const daysRunning = metrics.byDay.length;
  if (daysRunning === 0) return 0;
  const expectedSpend = dailyBudget * daysRunning;
  return (metrics.spend / expectedSpend) * 100;
}

export function calculateAvgDailySpend(campaign: Campaign): number {
  const daysRunning = campaign.metrics.byDay.length;
  if (daysRunning === 0) return 0;
  return campaign.metrics.spend / daysRunning;
}

export interface PeriodComparison {
  current: number;
  previous: number;
  change: number;
  changePercent: number;
}

export function calculatePeriodComparison(
  byDay: DayMetrics[],
  metric: "impressions" | "taps" | "spend",
  days: number = 7
): PeriodComparison {
  const sorted = [...byDay].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const currentPeriod = sorted.slice(0, days);
  const previousPeriod = sorted.slice(days, days * 2);

  const current = currentPeriod.reduce((sum, d) => sum + d[metric], 0);
  const previous = previousPeriod.reduce((sum, d) => sum + d[metric], 0);
  const change = current - previous;
  const changePercent = previous === 0 ? (current > 0 ? 100 : 0) : (change / previous) * 100;

  return { current, previous, change, changePercent };
}

export function formatCurrencyValue(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercentage(value: number, decimals: number = 2): string {
  return value.toFixed(decimals) + "%";
}

export function formatCompactNumber(value: number): string {
  if (value >= 1000000) return (value / 1000000).toFixed(1) + "M";
  if (value >= 1000) return (value / 1000).toFixed(1) + "K";
  return value.toLocaleString();
}
