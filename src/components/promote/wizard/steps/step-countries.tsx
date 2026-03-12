"use client";

import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CampaignFormData } from "@/types/promote";

interface StepCountriesProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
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

export function StepCountries({ formData, onUpdate }: StepCountriesProps) {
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
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-medium">Where do you want to advertise?</h3>
        <p className="text-sm text-muted-foreground">
          Select the countries where your ads will be shown
        </p>
      </div>

      <div className="space-y-3">
        <Label>Countries</Label>
        {formData.countries.length > 0 && (
          <div className="flex flex-wrap gap-2">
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
        )}
        {availableCountries.length > 0 && (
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
        )}
      </div>
    </div>
  );
}
