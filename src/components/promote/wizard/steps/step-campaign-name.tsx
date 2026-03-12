"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { CampaignFormData, AdChannel } from "@/types/promote";
import { CHANNELS } from "@/lib/promote-constants";

interface StepCampaignNameProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel: AdChannel;
}

export function StepCampaignName({ formData, onUpdate, channel }: StepCampaignNameProps) {
  const channelConfig = CHANNELS[channel];
  const Icon = channelConfig.icon;

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
        <div className={`p-2 rounded-lg ${channelConfig.color}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-medium">{channelConfig.name} Campaign</p>
          <p className="text-sm text-muted-foreground">{channelConfig.description}</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Campaign Name</Label>
        <Input
          id="name"
          placeholder="e.g., Spring Recipe Promotion"
          value={formData.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          autoFocus
        />
        <p className="text-xs text-muted-foreground">
          Choose a name that helps you identify this campaign
        </p>
      </div>
    </div>
  );
}
