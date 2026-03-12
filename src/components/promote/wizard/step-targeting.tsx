"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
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
import { RECIPE_CATEGORIES, INGREDIENT_CATEGORIES } from "@/lib/targeting-constants";
import { estimateReach, formatReach } from "@/lib/reach-estimator";
import type { CampaignFormData, BidStrategyType, DeviceType, CustomerType, AdChannel } from "@/types/promote";

interface StepTargetingProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel?: AdChannel;
  countries?: string[];
}

export function StepTargeting({ formData, onUpdate, channel, countries }: StepTargetingProps) {
  const isSpecific = formData.targeting.audienceMode === "specific";

  const reachEstimate = channel && countries
    ? estimateReach(countries, formData.targeting, channel)
    : null;

  const updateTargeting = (updates: Partial<typeof formData.targeting>) => {
    onUpdate({ targeting: { ...formData.targeting, ...updates } });
  };

  const toggleDevice = (device: DeviceType) => {
    const current = formData.targeting.devices || [];
    const updated = current.includes(device)
      ? current.filter((d) => d !== device)
      : [...current, device];
    updateTargeting({ devices: updated.length > 0 ? updated : undefined });
  };

  const toggleCustomerType = (type: CustomerType) => {
    const current = formData.targeting.customerTypes || [];
    const updated = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    updateTargeting({ customerTypes: updated.length > 0 ? updated : undefined });
  };

  return (
    <div className="space-y-8">
      {/* Audience */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">Who should see your ads?</h3>
          <p className="text-sm text-muted-foreground">
            Choose your target audience for this campaign
          </p>
        </div>

        <RadioGroup
          value={formData.targeting.audienceMode}
          onValueChange={(v) =>
            updateTargeting({ audienceMode: v as "all" | "specific" })
          }
        >
          <div className="flex items-start space-x-3 p-4 border rounded-lg">
            <RadioGroupItem value="all" id="all" className="mt-1" />
            <div>
              <Label htmlFor="all" className="text-base font-medium cursor-pointer">
                All users
              </Label>
              <p className="text-sm text-muted-foreground">
                Show ads to all FoodFix users in selected countries
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 border rounded-lg">
            <RadioGroupItem value="specific" id="specific" className="mt-1" />
            <div className="flex-1">
              <Label htmlFor="specific" className="text-base font-medium cursor-pointer">
                Specific audience
              </Label>
              <p className="text-sm text-muted-foreground mb-4">
                Target specific devices or customer types
              </p>

              {isSpecific && (
                <div className="space-y-4 pt-2 border-t">
                  {/* Devices */}
                  <div className="space-y-2">
                    <Label className="text-sm">Devices</Label>
                    <div className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="ios"
                          checked={formData.targeting.devices?.includes("ios")}
                          onCheckedChange={() => toggleDevice("ios")}
                        />
                        <Label htmlFor="ios" className="font-normal cursor-pointer">
                          iOS
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="android"
                          checked={formData.targeting.devices?.includes("android")}
                          onCheckedChange={() => toggleDevice("android")}
                        />
                        <Label htmlFor="android" className="font-normal cursor-pointer">
                          Android
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Customer Types */}
                  <div className="space-y-2">
                    <Label className="text-sm">Customer Types</Label>
                    <div className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="new"
                          checked={formData.targeting.customerTypes?.includes("new")}
                          onCheckedChange={() => toggleCustomerType("new")}
                        />
                        <Label htmlFor="new" className="font-normal cursor-pointer">
                          New customers
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="returning"
                          checked={formData.targeting.customerTypes?.includes("returning")}
                          onCheckedChange={() => toggleCustomerType("returning")}
                        />
                        <Label htmlFor="returning" className="font-normal cursor-pointer">
                          Returning customers
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Recipe Categories - only for recipe_ads */}
                  {channel === "recipe_ads" && (
                    <div className="space-y-2">
                      <Label className="text-sm">Recipe Categories</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {RECIPE_CATEGORIES.map((cat) => (
                          <div key={cat} className="flex items-center space-x-2">
                            <Checkbox
                              id={`cat-${cat}`}
                              checked={formData.targeting.recipeCategories?.includes(cat)}
                              onCheckedChange={() => {
                                const current = formData.targeting.recipeCategories || [];
                                const updated = current.includes(cat)
                                  ? current.filter((c) => c !== cat)
                                  : [...current, cat];
                                updateTargeting({
                                  recipeCategories: updated.length > 0 ? updated : undefined,
                                });
                              }}
                            />
                            <Label htmlFor={`cat-${cat}`} className="font-normal cursor-pointer text-sm">
                              {cat}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ingredient Categories - only for ingredient_ads */}
                  {channel === "ingredient_ads" && (
                    <div className="space-y-2">
                      <Label className="text-sm">Ingredient Categories</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {INGREDIENT_CATEGORIES.map((cat) => (
                          <div key={cat} className="flex items-center space-x-2">
                            <Checkbox
                              id={`cat-${cat}`}
                              checked={formData.targeting.ingredientCategories?.includes(cat)}
                              onCheckedChange={() => {
                                const current = formData.targeting.ingredientCategories || [];
                                const updated = current.includes(cat)
                                  ? current.filter((c) => c !== cat)
                                  : [...current, cat];
                                updateTargeting({
                                  ingredientCategories: updated.length > 0 ? updated : undefined,
                                });
                              }}
                            />
                            <Label htmlFor={`cat-${cat}`} className="font-normal cursor-pointer text-sm">
                              {cat}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* Bidding */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">Bidding</h3>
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
              You'll never pay more than this amount per tap
            </p>
          </div>
        )}
      </div>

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
