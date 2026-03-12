"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BID_STRATEGIES, DEFAULT_MAX_BID } from "@/lib/promote-constants";
import { estimateReach, formatReach } from "@/lib/reach-estimator";
import type { CampaignFormData, BidStrategyType, AdChannel } from "@/types/promote";

interface StepBiddingProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel: AdChannel;
}

export function StepBidding({ formData, onUpdate, channel }: StepBiddingProps) {
  const reachEstimate = formData.countries.length > 0
    ? estimateReach(formData.countries, formData.targeting, channel)
    : null;

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-medium">Set your bidding strategy</h3>
        <p className="text-sm text-muted-foreground">
          Choose how you want to bid for ad placements
        </p>
      </div>

      <div className="space-y-2">
        <Label>Bid Strategy</Label>
        <Select
          value={formData.bidStrategy.type}
          onValueChange={(v) =>
            onUpdate({ bidStrategy: { type: v as BidStrategyType } })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(BID_STRATEGIES).map(([key, value]) => (
              <SelectItem key={key} value={key}>
                <div>
                  <p className="font-medium">{value.name}</p>
                  <p className="text-xs text-muted-foreground">{value.description}</p>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {formData.bidStrategy.type === "manual_cpt" && (
        <div className="space-y-2">
          <Label htmlFor="maxBid">Max Bid (Cost per Tap)</Label>
          <div className="relative max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {formData.currency}
            </span>
            <Input
              id="maxBid"
              type="number"
              min={0.01}
              max={10}
              step={0.01}
              value={formData.maxBid}
              onChange={(e) =>
                onUpdate({ maxBid: parseFloat(e.target.value) || DEFAULT_MAX_BID })
              }
              className="pl-12"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            You&apos;ll never pay more than this amount per tap
          </p>
        </div>
      )}

      {reachEstimate && reachEstimate.max > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 flex items-center gap-3">
            <Users className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Estimated Reach</p>
              <p className="text-lg font-bold text-primary">
                {formatReach(reachEstimate)}
              </p>
              <p className="text-xs text-muted-foreground">
                estimated impressions per day
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
