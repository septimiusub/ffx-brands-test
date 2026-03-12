"use client";

import { useMemo, useState } from "react";
import { X, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getShopIngredients } from "@/data/repository";

interface ShopIngredientLinkerProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export function ShopIngredientLinker({ value, onChange, disabled }: ShopIngredientLinkerProps) {
  const [open, setOpen] = useState(false);
  const shopIngredients = useMemo(() => getShopIngredients(), []);

  const selectedItems = useMemo(() => {
    return shopIngredients.filter((s) => value.includes(s.id));
  }, [shopIngredients, value]);

  const handleSelect = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((v) => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const handleRemove = (id: string) => {
    onChange(value.filter((v) => v !== id));
  };

  return (
    <div className="space-y-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start"
            disabled={disabled}
          >
            {value.length > 0
              ? `${value.length} shop product${value.length === 1 ? "" : "s"} linked`
              : "Link shop products..."}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[350px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search shop products..." />
            <CommandList>
              <CommandEmpty>No shop product found.</CommandEmpty>
              <CommandGroup>
                {shopIngredients.map((item) => {
                  const isSelected = value.includes(item.id);
                  return (
                    <CommandItem
                      key={item.id}
                      onSelect={() => handleSelect(item.id)}
                    >
                      <div
                        className={`mr-2 flex h-4 w-4 items-center justify-center rounded-sm border ${
                          isSelected
                            ? "bg-primary border-primary text-primary-foreground"
                            : "opacity-50"
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </div>
                      <span className="font-medium text-xs text-muted-foreground mr-1.5">
                        {item.shopName}:
                      </span>
                      {item.productName}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedItems.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {selectedItems.map((item) => (
            <Badge key={item.id} variant="secondary" className="gap-1">
              <span className="text-muted-foreground">{item.shopName}:</span>
              {item.productName}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  className="ml-1 rounded-full hover:bg-muted"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
