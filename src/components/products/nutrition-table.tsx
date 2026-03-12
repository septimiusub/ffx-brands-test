"use client";

import type { NutritionFacts } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface NutritionTableProps {
  nutrition: NutritionFacts;
}

const NUTRITION_ROWS: { key: keyof NutritionFacts; label: string; unit: string; indent?: boolean }[] = [
  { key: "energyKj", label: "Valoare energetică", unit: "kJ" },
  { key: "energyKcal", label: "", unit: "kcal" },
  { key: "fat", label: "Grăsimi", unit: "g" },
  { key: "saturatedFat", label: "din care acizi grași saturați", unit: "g", indent: true },
  { key: "carbohydrates", label: "Glucide", unit: "g" },
  { key: "sugars", label: "din care zaharuri", unit: "g", indent: true },
  { key: "protein", label: "Proteine", unit: "g" },
  { key: "salt", label: "Sare", unit: "g" },
];

export function NutritionTable({ nutrition }: NutritionTableProps) {
  return (
    <Card variant="glass-subtle">
      <CardHeader>
        <CardTitle className="text-base">Informații nutriționale</CardTitle>
        <p className="text-xs text-muted-foreground">per 100g / 100ml</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          {NUTRITION_ROWS.map((row, index) => (
            <div key={row.key}>
              {index > 0 && <Separator />}
              <div className="flex items-center justify-between py-2">
                <span
                  className={`text-sm ${
                    row.indent ? "pl-4 text-muted-foreground" : "font-medium"
                  }`}
                >
                  {row.label}
                </span>
                <span className="text-sm font-medium tabular-nums">
                  {nutrition[row.key] != null ? `${nutrition[row.key]} ${row.unit}` : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
