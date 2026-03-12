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
import { getIngredients } from "@/data/repository";

interface IngredientLinkerProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export function IngredientLinker({ value, onChange, disabled }: IngredientLinkerProps) {
  const [open, setOpen] = useState(false);
  const ingredients = useMemo(() => getIngredients(), []);

  const selectedIngredients = useMemo(() => {
    return ingredients.filter((ing) => value.includes(ing.id));
  }, [ingredients, value]);

  const handleSelect = (ingredientId: string) => {
    if (value.includes(ingredientId)) {
      onChange(value.filter((id) => id !== ingredientId));
    } else {
      onChange([...value, ingredientId]);
    }
  };

  const handleRemove = (ingredientId: string) => {
    onChange(value.filter((id) => id !== ingredientId));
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
              ? `${value.length} ingredient${value.length === 1 ? "" : "s"} selected`
              : "Select ingredients..."}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search ingredients..." />
            <CommandList>
              <CommandEmpty>No ingredient found.</CommandEmpty>
              <CommandGroup>
                {ingredients.map((ingredient) => {
                  const isSelected = value.includes(ingredient.id);
                  return (
                    <CommandItem
                      key={ingredient.id}
                      onSelect={() => handleSelect(ingredient.id)}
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
                      {ingredient.name}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selectedIngredients.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {selectedIngredients.map((ingredient) => (
            <Badge key={ingredient.id} variant="secondary" className="gap-1">
              {ingredient.name}
              {!disabled && (
                <button
                  type="button"
                  onClick={() => handleRemove(ingredient.id)}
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
