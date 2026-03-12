"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { CampaignFormData } from "@/types/promote";

interface StepScheduleProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
}

export function StepSchedule({ formData, onUpdate }: StepScheduleProps) {
  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-medium">When should your campaign run?</h3>
        <p className="text-sm text-muted-foreground">
          Set a start date and optionally an end date
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="startDate">Start Date</Label>
        <Input
          id="startDate"
          type="date"
          value={formData.startDate}
          onChange={(e) => onUpdate({ startDate: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="endDate">End Date (Optional)</Label>
        <Input
          id="endDate"
          type="date"
          value={formData.endDate || ""}
          onChange={(e) =>
            onUpdate({ endDate: e.target.value || undefined })
          }
          min={formData.startDate}
        />
        <p className="text-xs text-muted-foreground">
          Leave empty for an ongoing campaign
        </p>
      </div>
    </div>
  );
}
