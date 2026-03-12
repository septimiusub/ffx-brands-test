"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CHANNELS, MIN_DAILY_BUDGET, MAX_DAILY_BUDGET } from "@/lib/promote-constants";
import { SUPPORTED_CURRENCIES, getCurrencyList } from "@/lib/currency";
import type { CampaignFormData, AdChannel } from "@/types/promote";

interface StepSettingsProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel: AdChannel;
}

const AVAILABLE_COUNTRIES = [
  "Romania",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
];

export function StepSettings({ formData, onUpdate, channel }: StepSettingsProps) {
  const channelConfig = CHANNELS[channel];
  const Icon = channelConfig.icon;

  const addCountry = (country: string) => {
    if (!formData.countries.includes(country)) {
      onUpdate({ countries: [...formData.countries, country] });
    }
  };

  const removeCountry = (country: string) => {
    onUpdate({ countries: formData.countries.filter((c) => c !== country) });
  };

  const availableCountries = AVAILABLE_COUNTRIES.filter(
    (c) => !formData.countries.includes(c)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
        <div className={`p-2 rounded-lg ${channelConfig.color}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-medium">{channelConfig.name} Campaign</p>
          <p className="text-sm text-muted-foreground">{channelConfig.description}</p>
        </div>
      </div>

      {/* Campaign Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Campaign Name *</Label>
        <Input
          id="name"
          placeholder="e.g., Spring Recipe Promotion"
          value={formData.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
        />
      </div>

      {/* Countries */}
      <div className="space-y-2">
        <Label>Countries *</Label>
        <div className="flex flex-wrap gap-2 mb-2">
          {formData.countries.map((country) => (
            <Badge key={country} variant="secondary" className="gap-1">
              {country}
              <button
                type="button"
                onClick={() => removeCountry(country)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <Select onValueChange={addCountry} value="">
          <SelectTrigger>
            <SelectValue placeholder="Add country..." />
          </SelectTrigger>
          <SelectContent>
            {availableCountries.map((country) => (
              <SelectItem key={country} value={country}>
                {country}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Currency */}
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

      {/* Budget */}
      <div className="space-y-4">
        <Label>Daily Budget *</Label>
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

      {/* Lifetime Budget (Optional) */}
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

      {/* Schedule */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date *</Label>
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
        </div>
      </div>
    </div>
  );
}
