"use client";

import { useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/page-header";
import { getRecipeById, getIngredientsByIds } from "@/data/repository";

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const recipeId = params.recipeId as string;

  const recipe = useMemo(() => getRecipeById(recipeId), [recipeId]);

  if (!recipe) {
    router.push("/recipes");
    return null;
  }

  const ingredients = getIngredientsByIds(recipe.content.ingredients);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <PageHeader title={recipe.title} />
        <div className="flex-1" />
        <Button asChild>
          <Link href={`/promote/recipe-ads/campaigns/new?recipeId=${recipe.id}`}>
            <Megaphone className="mr-2 h-4 w-4" />
            Start Promotion
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card variant="glass" className="overflow-hidden">
            <AspectRatio ratio={16 / 9}>
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className="object-cover w-full h-full"
              />
            </AspectRatio>
          </Card>

          <Card variant="glass-subtle">
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{recipe.description}</p>
            </CardContent>
          </Card>

          <Card variant="glass-subtle">
            <CardHeader>
              <CardTitle>Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2">
                {recipe.content.steps.map((step, index) => (
                  <li key={index} className="text-muted-foreground">
                    {step}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card variant="glass-subtle">
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {ingredients.map((ingredient) => (
                  <Badge key={ingredient.id} variant="secondary">
                    {ingredient.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="glass-primary">
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="font-medium">
                  {new Date(recipe.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Total ingredients</p>
                <p className="font-medium">{ingredients.length}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Total steps</p>
                <p className="font-medium">{recipe.content.steps.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
