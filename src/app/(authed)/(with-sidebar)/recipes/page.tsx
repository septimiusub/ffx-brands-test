"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, ChefHat, Megaphone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { CreateRecipeModal } from "@/components/recipes/create-recipe-modal";
import { useOrg } from "@/providers/org-provider";
import { getRecipesByOrg, getIngredientsByIds } from "@/data/repository";

export default function RecipesPage() {
  const router = useRouter();
  const { activeOrg, canCreate } = useOrg();

  const recipes = useMemo(
    () => (activeOrg ? getRecipesByOrg(activeOrg.id) : []),
    [activeOrg]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const filteredRecipes = useMemo(() => {
    if (!searchQuery) return recipes;
    return recipes.filter((r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [recipes, searchQuery]);

  if (recipes.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Recipes"
          description="Manage your brand's recipes"
          action={
            canCreate("recipes")
              ? {
                  label: "Add recipe",
                  icon: Plus,
                  onClick: () => setCreateModalOpen(true),
                }
              : undefined
          }
        />
        <EmptyState
          icon={ChefHat}
          title="No recipes yet"
          description="Create recipes to promote them in the FoodFix app home feed."
          action={
            canCreate("recipes")
              ? {
                  label: "Add recipe",
                  onClick: () => setCreateModalOpen(true),
                }
              : undefined
          }
        />
        <CreateRecipeModal
          open={createModalOpen}
          onOpenChange={setCreateModalOpen}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recipes"
        description="Manage your brand's recipes"
        action={
          canCreate("recipes")
            ? {
                label: "Add recipe",
                icon: Plus,
                onClick: () => setCreateModalOpen(true),
              }
            : undefined
        }
      />

      <div className="relative w-full sm:w-64">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-8"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredRecipes.map((recipe) => {
          const ingredients = getIngredientsByIds(recipe.content.ingredients);
          return (
            <div
              key={recipe.id}
              className="group cursor-pointer"
              onClick={() => router.push(`/recipes/${recipe.id}`)}
            >
              <Card variant="glass" className="overflow-hidden transition-shadow hover:shadow-md">
                <div className="relative h-40 w-full">
                  <Image
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <CardContent className="p-3">
                  <h3 className="font-semibold text-sm mb-1 line-clamp-1">{recipe.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {recipe.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {ingredients.slice(0, 3).map((ing) => (
                      <Badge key={ing.id} variant="outline" className="text-[10px] px-1.5 py-0">
                        {ing.name}
                      </Badge>
                    ))}
                    {ingredients.length > 3 && (
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        +{ingredients.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="px-3 pb-3 pt-0 gap-2">
                  <Button variant="outline" size="sm" className="flex-1 h-8 text-xs" asChild>
                    <Link href={`/recipes/${recipe.id}`}>View</Link>
                  </Button>
                  <Button size="sm" className="flex-1 h-8 text-xs" asChild>
                    <Link
                      href={`/promote/recipe-ads/campaigns/new?recipeId=${recipe.id}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Megaphone className="mr-1.5 h-3 w-3" />
                      Promote
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          );
        })}
      </div>

      <CreateRecipeModal
        open={createModalOpen}
        onOpenChange={setCreateModalOpen}
      />
    </div>
  );
}
