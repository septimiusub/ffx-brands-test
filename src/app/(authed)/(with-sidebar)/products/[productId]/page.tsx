"use client";

import { useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Pencil, Megaphone, ExternalLink, Store, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { NutritionTable } from "@/components/products/nutrition-table";
import { useOrg } from "@/providers/org-provider";
import {
  getProductById,
  getIngredientsByIds,
  getShopIngredientsByIds,
  getOrganizationById,
} from "@/data/repository";

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { canEdit } = useOrg();
  const productId = params.productId as string;

  const product = useMemo(() => getProductById(productId), [productId]);
  const org = useMemo(
    () => (product ? getOrganizationById(product.orgId) : undefined),
    [product]
  );
  const ingredients = useMemo(
    () => (product?.linkedIngredientIds ? getIngredientsByIds(product.linkedIngredientIds) : []),
    [product]
  );
  const shopIngredients = useMemo(
    () => (product?.linkedShopIngredientIds ? getShopIngredientsByIds(product.linkedShopIngredientIds) : []),
    [product]
  );

  if (!product) {
    router.push("/products");
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.push("/products")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <div className="flex-1 min-w-0">
          {/* Brand row */}
          <div className="flex items-center gap-2 mb-1">
            {org && (
              <Avatar className="h-5 w-5">
                <AvatarImage src={org.logoUrl} alt={org.name} />
                <AvatarFallback className="text-[10px]">{org.name[0]}</AvatarFallback>
              </Avatar>
            )}
            <span className="text-sm text-muted-foreground">{product.brandName}</span>
          </div>

          {/* Title row */}
          <h1 className="text-2xl font-semibold tracking-tight truncate">{product.name}</h1>

          {/* Badges */}
          <div className="flex items-center gap-2 mt-2">
            <StatusBadge status={product.status} />
            {product.orchestrationStatus === "ready" && (
              <Badge variant="secondary" className="bg-green-500/10 text-green-600 gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Page Ready
              </Badge>
            )}
            {product.orchestrationStatus === "pending" && (
              <Badge variant="secondary" className="bg-blue-500/10 text-blue-500 gap-1">
                <Clock className="h-3 w-3" />
                Processing
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          {canEdit("products") && (
            <Button variant="outline" asChild>
              <Link href={`/products/${product.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </Button>
          )}
          <Button asChild>
            <Link href={`/promote/new?productId=${product.id}`}>
              <Megaphone className="mr-2 h-4 w-4" />
              Promote
            </Link>
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="profile">
        <TabsList variant="line">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          <TabsTrigger value="ingredients">Linked Ingredients</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {/* Product Image */}
              {product.imageUrl && (
                <Card variant="glass" className="overflow-hidden">
                  <AspectRatio ratio={4 / 3}>
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                  </AspectRatio>
                </Card>
              )}

              {/* Label Information */}
              <Card variant="glass-subtle">
                <CardHeader>
                  <CardTitle>Label Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{product.labelInfo}</p>
                </CardContent>
              </Card>

              {/* Allergens */}
              {product.allergens && (
                <Card variant="glass-subtle" className="border-orange-500/20">
                  <CardHeader>
                    <CardTitle className="text-orange-600 dark:text-orange-400">
                      Allergens
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{product.allergens}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Brand Card */}
              <Card variant="glass-primary">
                <CardHeader>
                  <CardTitle>Brand</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-3">
                  {org && (
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={org.logoUrl} alt={org.name} />
                      <AvatarFallback>{org.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <p className="font-medium">{product.brandName}</p>
                    <p className="text-xs text-muted-foreground">{org?.name}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <Card variant="glass-subtle">
                <CardHeader>
                  <CardTitle>Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {product.recommendedPrice != null && (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground">Recommended Price</p>
                        <p className="font-medium text-lg">
                          {product.recommendedPrice.toFixed(2)} {product.currency || "RON"}
                        </p>
                      </div>
                      <Separator />
                    </>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Last updated</p>
                    <p className="font-medium">
                      {new Date(product.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  {product.externalLink && (
                    <>
                      <Separator />
                      <div>
                        <p className="text-sm text-muted-foreground">External Link</p>
                        <a
                          href={product.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Visit page
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Nutrition Tab */}
        <TabsContent value="nutrition" className="mt-6">
          <div className="max-w-md">
            {product.nutrition ? (
              <NutritionTable nutrition={product.nutrition} />
            ) : (
              <Card variant="glass-subtle">
                <CardContent className="py-12 text-center text-muted-foreground">
                  No nutrition data available. Edit the product to add nutrition facts.
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Linked Ingredients Tab */}
        <TabsContent value="ingredients" className="mt-6">
          <div className="space-y-6">
            {/* FoodFix Ingredients */}
            <Card variant="glass-subtle">
              <CardHeader>
                <CardTitle>FoodFix Ingredients</CardTitle>
              </CardHeader>
              <CardContent>
                {ingredients.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {ingredients.map((ing) => (
                      <Badge key={ing.id} variant="secondary">
                        {ing.name}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No FoodFix ingredients linked yet.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Shop Ingredients */}
            <Card variant="glass-subtle">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-4 w-4" />
                  Shop Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                {shopIngredients.length > 0 ? (
                  <div className="space-y-3">
                    {shopIngredients.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            {item.shopName}
                          </p>
                          <p className="font-medium">{item.productName}</p>
                        </div>
                        {item.productUrl && (
                          <a
                            href={item.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                          >
                            View
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No shop products linked yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="mt-6">
          <Card variant="glass-subtle">
            <CardHeader>
              <CardTitle>Product Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <div className="mt-1">
                    <StatusBadge status={product.status} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Orchestration</p>
                  <div className="mt-1">
                    {product.orchestrationStatus === "ready" && (
                      <Badge variant="secondary" className="bg-green-500/10 text-green-600 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Page Ready
                      </Badge>
                    )}
                    {product.orchestrationStatus === "pending" && (
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-500 gap-1">
                        <Clock className="h-3 w-3" />
                        Processing
                      </Badge>
                    )}
                    {product.orchestrationStatus === "none" && (
                      <span className="text-sm text-muted-foreground">Not generated yet</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Brand Name</p>
                  <p className="font-medium">{product.brandName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Updated</p>
                  <p className="font-medium">
                    {new Date(product.updatedAt).toLocaleString()}
                  </p>
                </div>
                {product.recommendedPrice != null && (
                  <div>
                    <p className="text-sm text-muted-foreground">Recommended Price</p>
                    <p className="font-medium">
                      {product.recommendedPrice.toFixed(2)} {product.currency || "RON"}
                    </p>
                  </div>
                )}
                {product.externalLink && (
                  <div>
                    <p className="text-sm text-muted-foreground">External Link</p>
                    <a
                      href={product.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                    >
                      {product.externalLink}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>

              {canEdit("products") && (
                <>
                  <Separator />
                  <Button variant="outline" asChild>
                    <Link href={`/products/${product.id}/edit`}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit Product
                    </Link>
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
