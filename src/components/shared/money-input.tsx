"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface MoneyInputProps {
  value: number;
  onChange: (value: number) => void;
  currency?: string;
  min?: number;
  max?: number;
  className?: string;
  disabled?: boolean;
}

export function MoneyInput({
  value,
  onChange,
  currency = "EUR",
  min = 0,
  max,
  className,
  disabled,
}: MoneyInputProps) {
  const currencySymbols: Record<string, string> = {
    EUR: "\u20AC",
    USD: "$",
    GBP: "\u00A3",
    RON: "RON",
  };

  const symbol = currencySymbols[currency] || currency;

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        {symbol}
      </span>
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        min={min}
        max={max}
        step="0.01"
        className={cn("pl-8", className)}
        disabled={disabled}
      />
    </div>
  );
}
