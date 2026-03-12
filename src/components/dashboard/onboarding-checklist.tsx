"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, X, ArrowRight, Package, ChefHat, Megaphone, Building2 } from "lucide-react";
import { getProductsByOrg, getRecipesByOrg } from "@/data/repository";
import { getCampaignsByOrg } from "@/data/promote-repository";
import type { Organization } from "@/types";

interface OnboardingChecklistProps {
  org: Organization;
}

interface ChecklistTask {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  href: string;
  isComplete: boolean;
}

export function OnboardingChecklist({ org }: OnboardingChecklistProps) {
  const router = useRouter();
  const [dismissed, setDismissed] = useState(false);

  const storageKey = `ffx_onboarding_dismissed_${org.id}`;

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDismissed(localStorage.getItem(storageKey) === "true");
    }
  }, [storageKey]);

  const tasks: ChecklistTask[] = useMemo(() => {
    const products = getProductsByOrg(org.id);
    const recipes = getRecipesByOrg(org.id);
    const campaigns = getCampaignsByOrg(org.id);

    return [
      {
        id: "profile",
        title: "Complete organization profile",
        description: "Add your logo, website, and contact details",
        icon: Building2,
        href: "/org/settings",
        isComplete: !!(org.logoUrl && org.websiteUrl && org.contactEmail),
      },
      {
        id: "product",
        title: "Add your first product",
        description: "Link products with FoodFix ingredients",
        icon: Package,
        href: "/products/new",
        isComplete: products.length > 0,
      },
      {
        id: "recipe",
        title: "Create a recipe",
        description: "Share recipes featuring your products",
        icon: ChefHat,
        href: "/recipes/new",
        isComplete: recipes.length > 0,
      },
      {
        id: "campaign",
        title: "Launch your first campaign",
        description: "Start promoting to FoodFix users",
        icon: Megaphone,
        href: "/promote",
        isComplete: campaigns.length > 0,
      },
    ];
  }, [org]);

  const completedCount = tasks.filter((t) => t.isComplete).length;
  const allComplete = completedCount === tasks.length;
  const progress = (completedCount / tasks.length) * 100;

  if (dismissed || allComplete) return null;

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      localStorage.setItem(storageKey, "true");
    }
  };

  return (
    <Card variant="glass">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div>
          <CardTitle className="text-lg">Get started with FoodFix Brands</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Complete these steps to set up your brand portal
          </p>
        </div>
        <Button variant="ghost" size="icon" onClick={handleDismiss}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Progress value={progress} className="h-2 flex-1" />
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            {completedCount}/{tasks.length}
          </span>
        </div>

        <div className="space-y-2">
          {tasks.map((task) => {
            const Icon = task.icon;
            return (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  task.isComplete
                    ? "bg-muted/50 opacity-60"
                    : "bg-muted hover:bg-accent cursor-pointer"
                }`}
                onClick={() => !task.isComplete && router.push(task.href)}
              >
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                    task.isComplete
                      ? "bg-green-500/20 text-green-500"
                      : "bg-primary/20 text-primary"
                  }`}
                >
                  {task.isComplete ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.isComplete ? "line-through" : ""
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{task.description}</p>
                </div>
                {!task.isComplete && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
