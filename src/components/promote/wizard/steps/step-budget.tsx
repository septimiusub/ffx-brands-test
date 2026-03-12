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
import { MIN_DAILY_BUDGET, MAX_DAILY_BUDGET } from "@/lib/promote-constants";
import { getCurrencyList } from "@/lib/currency";
import type { CampaignFormData } from "@/types/promote";

interface StepBudgetProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
}

export function StepBudget({ formData, onUpdate }: StepBudgetProps) {
  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-medium">Set your budget</h3>
        <p className="text-sm text-muted-foreground">
          How much do you want to spend on this campaign?
        </p>
      </div>

      <div className="space-y-2">
        <Label>Currency</Label>
        <Select
          value={formData.currency}
          onValueChange={(v) => onUpdate({ currency: v })}
        >
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {getCurrencyList().map((curr) => (
              <SelectItem key={curr.code} value={curr.code}>
                {curr.symbol} {curr.code} - {curr.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Daily Budget</Label>
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {formData.currency}
            </span>
            <Input
              type="number"
              min={MIN_DAILY_BUDGET}
              max={MAX_DAILY_BUDGET}
              value={formData.dailyBudget}
              onChange={(e) =>
                onUpdate({ dailyBudget: parseFloat(e.target.value) || 0 })
              }
              className="pl-12"
            />
          </div>
          <span className="text-muted-foreground">/day</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Minimum daily budget is {formData.currency} {MIN_DAILY_BUDGET}
        </p>
      </div>

      <div className="space-y-2">
        <Label>Total Budget (Optional)</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {formData.currency}
          </span>
          <Input
            type="number"
            min={0}
            value={formData.totalBudget || ""}
            onChange={(e) =>
              onUpdate({
                totalBudget: e.target.value
                  ? parseFloat(e.target.value)
                  : undefined,
              })
            }
            placeholder="Leave empty for no limit"
            className="pl-12"
          />
        </div>
      </div>
    </div>
  );
}
