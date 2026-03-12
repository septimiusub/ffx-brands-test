"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Play,
  Pause,
  Plus,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { Activity, ActivityType } from "@/types/promote";

interface RecentActivityProps {
  activities: Activity[];
}

const activityConfig: Record<
  ActivityType,
  { icon: typeof Play; color: string; text: (a: Activity) => string }
> = {
  campaign_created: {
    icon: Plus,
    color: "text-blue-500",
    text: (a) => `Campaign "${a.campaignName}" created`,
  },
  campaign_activated: {
    icon: Play,
    color: "text-green-500",
    text: (a) => `Campaign "${a.campaignName}" went active`,
  },
  campaign_paused: {
    icon: Pause,
    color: "text-orange-500",
    text: (a) => `Campaign "${a.campaignName}" paused`,
  },
  campaign_completed: {
    icon: CheckCircle,
    color: "text-teal-500",
    text: (a) => `Campaign "${a.campaignName}" completed`,
  },
  ad_created: {
    icon: Plus,
    color: "text-blue-400",
    text: (a) => `Ad "${a.adName}" added to "${a.campaignName}"`,
  },
  ad_paused: {
    icon: Pause,
    color: "text-orange-400",
    text: (a) => `Ad "${a.adName}" paused`,
  },
  ad_approved: {
    icon: CheckCircle,
    color: "text-green-400",
    text: (a) => `Ad "${a.adName}" approved`,
  },
  ad_rejected: {
    icon: XCircle,
    color: "text-red-500",
    text: (a) => `Ad "${a.adName}" rejected`,
  },
};

function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function RecentActivity({ activities }: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <Card variant="glass-subtle">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Clock className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No recent activity</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="glass-subtle">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium">Recent Activity</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/promote/reports">
            View All
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const config = activityConfig[activity.type];
            const Icon = config.icon;

            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`p-1.5 rounded-full bg-muted ${config.color}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{config.text(activity)}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatTimeAgo(activity.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
