"use client";

import { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Plus,
  Pencil,
  ArrowRight,
  RefreshCcw,
} from "lucide-react";
import { getChangelogForCampaign } from "@/data/changelog-repository";
import type { ChangelogEntry } from "@/types/changelog";

interface CampaignHistoryTabProps {
  campaignId: string;
}

export function CampaignHistoryTab({ campaignId }: CampaignHistoryTabProps) {
  const entries = useMemo(
    () => getChangelogForCampaign(campaignId),
    [campaignId]
  );

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Clock className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="font-semibold mb-2">No history yet</h3>
        <p className="text-sm text-muted-foreground">
          Changes to this campaign will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground">
        CAMPAIGN HISTORY ({entries.length})
      </h3>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-4">
          {entries.map((entry) => (
            <HistoryEntry key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HistoryEntry({ entry }: { entry: ChangelogEntry }) {
  const actionConfig = getActionConfig(entry.action);

  return (
    <div className="relative flex gap-4 pl-0">
      <div
        className={`relative z-10 h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${actionConfig.bgColor}`}
      >
        <actionConfig.icon className={`h-4 w-4 ${actionConfig.iconColor}`} />
      </div>
      <Card variant="glass-subtle" className="flex-1">
        <CardContent className="p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-medium">{actionConfig.label}</p>
              <p className="text-xs text-muted-foreground">
                by {entry.userName || "System"}
              </p>
            </div>
            <time className="text-xs text-muted-foreground whitespace-nowrap">
              {formatTimestamp(entry.timestamp)}
            </time>
          </div>
          {entry.changes.length > 0 && (
            <div className="mt-2 space-y-1">
              {entry.changes.map((change, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <Badge variant="outline" className="text-[10px] font-mono">
                    {change.field}
                  </Badge>
                  {change.oldValue !== undefined && (
                    <>
                      <span className="text-red-400 line-through">
                        {formatValue(change.oldValue)}
                      </span>
                      <ArrowRight className="h-3 w-3" />
                    </>
                  )}
                  <span className="text-green-400">
                    {formatValue(change.newValue)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function getActionConfig(action: ChangelogEntry["action"]) {
  switch (action) {
    case "created":
      return {
        label: "Campaign Created",
        icon: Plus,
        bgColor: "bg-green-500/20",
        iconColor: "text-green-500",
      };
    case "updated":
      return {
        label: "Campaign Updated",
        icon: Pencil,
        bgColor: "bg-blue-500/20",
        iconColor: "text-blue-500",
      };
    case "status_changed":
      return {
        label: "Status Changed",
        icon: RefreshCcw,
        bgColor: "bg-yellow-500/20",
        iconColor: "text-yellow-500",
      };
    case "ad_added":
      return {
        label: "Ad Added",
        icon: Plus,
        bgColor: "bg-purple-500/20",
        iconColor: "text-purple-500",
      };
    case "ad_removed":
      return {
        label: "Ad Removed",
        icon: Clock,
        bgColor: "bg-red-500/20",
        iconColor: "text-red-500",
      };
    case "resubmitted":
      return {
        label: "Resubmitted for Review",
        icon: RefreshCcw,
        bgColor: "bg-orange-500/20",
        iconColor: "text-orange-500",
      };
  }
}

function formatValue(value: unknown): string {
  if (value === undefined || value === null) return "\u2014";
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}

function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
