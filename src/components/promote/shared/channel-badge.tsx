"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CHANNELS } from "@/lib/promote-constants";
import type { AdChannel } from "@/types/promote";

interface ChannelBadgeProps {
  channel: AdChannel;
  className?: string;
  showIcon?: boolean;
}

const channelColors: Record<AdChannel, string> = {
  recipe_ads: "bg-orange-500/10 text-orange-600 hover:bg-orange-500/20",
  ingredient_ads: "bg-green-500/10 text-green-600 hover:bg-green-500/20",
  media_ads: "bg-purple-500/10 text-purple-600 hover:bg-purple-500/20",
};

export function ChannelBadge({ channel, className, showIcon = false }: ChannelBadgeProps) {
  const config = CHANNELS[channel];
  const Icon = config.icon;

  return (
    <Badge variant="secondary" className={cn(channelColors[channel], className)}>
      {showIcon && <Icon className="mr-1 h-3 w-3" />}
      {config.name}
    </Badge>
  );
}
