"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { RECIPE_CATEGORIES, INGREDIENT_CATEGORIES } from "@/lib/targeting-constants";
import type { CampaignFormData, DeviceType, CustomerType, AdChannel } from "@/types/promote";

interface StepAudienceProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel: AdChannel;
}

export function StepAudience({ formData, onUpdate, channel }: StepAudienceProps) {
  const isSpecific = formData.targeting.audienceMode === "specific";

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
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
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
            <p className="text-sm text-muted-foreground">
              Target specific devices or customer types
            </p>
          </div>
        </div>
      </RadioGroup>

      {isSpecific && (
        <div className="space-y-6 pt-2">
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

          {/* Recipe Categories */}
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

          {/* Ingredient Categories */}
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
  );
}
