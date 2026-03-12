"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { CHANNELS, getChannelRoutes } from "@/lib/promote-constants";
import { cn } from "@/lib/utils";
import type { ChannelMetrics, AdChannel } from "@/types/promote";

interface ChannelCardsProps {
  channelMetrics: ChannelMetrics[];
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

const channelBgColors: Record<AdChannel, string> = {
  recipe_ads: "",
  ingredient_ads: "",
  media_ads: "",
};

const iconBgColors: Record<AdChannel, string> = {
  recipe_ads: "bg-orange-500",
  ingredient_ads: "bg-green-500",
  media_ads: "bg-purple-500",
};

export function ChannelCards({ channelMetrics, currency = "EUR" }: ChannelCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {channelMetrics.map((metrics) => {
        const channel = CHANNELS[metrics.channel];
        const routes = getChannelRoutes(metrics.channel);
        const Icon = channel.icon;

        return (
          <Card
            key={metrics.channel}
            variant="glass"
            className={cn("transition-all hover:shadow-[var(--glass-shadow-glow)] hover:border-[var(--glass-border-primary)]", channelBgColors[metrics.channel])}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", iconBgColors[metrics.channel])}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{channel.name}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-2">
              <p className="text-sm text-muted-foreground mb-3">{channel.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Campaigns</p>
                  <p className="font-semibold">
                    {metrics.activeCampaigns} active
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Spent</p>
                  <p className="font-semibold">
                    {formatCurrency(metrics.totalSpend, currency)}
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-2">
              <Button variant="glass-ghost" size="sm" className="w-full justify-between" asChild>
                <Link href={routes.dashboard}>
                  View Channel
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
