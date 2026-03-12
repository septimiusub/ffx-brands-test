"use client";

import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Plus, X, ChefHat, Package, Image as ImageIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getRecipesByOrg, getProductsByOrg } from "@/data/repository";
import { PRODUCT_PLACEMENTS } from "@/lib/promote-constants";
import type {
  CampaignFormData,
  AdFormData,
  AdChannel,
  Creative,
  RecipeCreative,
  ProductCreative,
  BannerCreative,
  ProductPlacement,
} from "@/types/promote";

interface StepAdsProps {
  formData: CampaignFormData;
  onUpdate: (updates: Partial<CampaignFormData>) => void;
  channel: AdChannel;
  orgId: string;
}

export function StepAds({ formData, onUpdate, channel, orgId }: StepAdsProps) {
  const recipes = useMemo(() => getRecipesByOrg(orgId), [orgId]);
  const products = useMemo(() => getProductsByOrg(orgId), [orgId]);

  const addAd = (ad: AdFormData) => {
    onUpdate({ ads: [...formData.ads, ad] });
  };

  const removeAd = (index: number) => {
    onUpdate({ ads: formData.ads.filter((_, i) => i !== index) });
  };

  const updateAd = (index: number, updates: Partial<AdFormData>) => {
    const newAds = [...formData.ads];
    newAds[index] = { ...newAds[index], ...updates };
    onUpdate({ ads: newAds });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Create Your Ads</h3>
        <p className="text-sm text-muted-foreground">
          {channel === "recipe_ads" && "Select recipes to promote in the home feed"}
          {channel === "ingredient_ads" && "Select products to show when users view ingredients"}
          {channel === "media_ads" && "Create banner ads for brand awareness"}
        </p>
      </div>

      {/* Existing Ads */}
      {formData.ads.map((ad, index) => (
        <Card key={index}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{ad.name}</p>
                <AdCreativeSummary creative={ad.creative} />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeAd(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Add New Ad Form */}
      {channel === "recipe_ads" && (
        <RecipeAdForm
          recipes={recipes}
          existingRecipeIds={formData.ads
            .filter((a) => a.creative.kind === "recipe")
            .map((a) => (a.creative as RecipeCreative).recipeId)}
          onAdd={addAd}
        />
      )}

      {channel === "ingredient_ads" && (
        <ProductAdForm
          products={products}
          existingProductIds={formData.ads
            .filter((a) => a.creative.kind === "product")
            .map((a) => (a.creative as ProductCreative).productId)}
          onAdd={addAd}
        />
      )}

      {channel === "media_ads" && <BannerAdForm onAdd={addAd} />}
    </div>
  );
}

// Recipe Ad Form
interface RecipeAdFormProps {
  recipes: { id: string; title: string; imageUrl: string }[];
  existingRecipeIds: string[];
  onAdd: (ad: AdFormData) => void;
}

function RecipeAdForm({ recipes, existingRecipeIds, onAdd }: RecipeAdFormProps) {
  const [selectedRecipeId, setSelectedRecipeId] = useState("");
  const [headline, setHeadline] = useState("");
  const [copy, setCopy] = useState("");

  const availableRecipes = recipes.filter(
    (r) => !existingRecipeIds.includes(r.id)
  );
  const selectedRecipe = recipes.find((r) => r.id === selectedRecipeId);

  const handleAdd = () => {
    if (!selectedRecipe) return;

    onAdd({
      name: selectedRecipe.title,
      creative: {
        kind: "recipe",
        recipeId: selectedRecipeId,
        headline: headline || undefined,
        copy: copy || undefined,
      },
    });

    setSelectedRecipeId("");
    setHeadline("");
    setCopy("");
  };

  if (availableRecipes.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No more recipes available to add
      </div>
    );
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Plus className="h-4 w-4" />
          Add Recipe Ad
        </div>

        <div className="space-y-2">
          <Label>Select Recipe</Label>
          <Select value={selectedRecipeId} onValueChange={setSelectedRecipeId}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a recipe..." />
            </SelectTrigger>
            <SelectContent>
              {availableRecipes.map((recipe) => (
                <SelectItem key={recipe.id} value={recipe.id}>
                  <div className="flex items-center gap-2">
                    <ChefHat className="h-4 w-4" />
                    {recipe.title}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedRecipeId && (
          <>
            <div className="space-y-2">
              <Label htmlFor="headline">Headline (Optional)</Label>
              <Input
                id="headline"
                placeholder="e.g., Quick weekday dinner"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                maxLength={50}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="copy">Ad Copy (Optional)</Label>
              <Textarea
                id="copy"
                placeholder="e.g., Ready in just 10 minutes!"
                value={copy}
                onChange={(e) => setCopy(e.target.value)}
                maxLength={150}
                rows={2}
              />
            </div>

            <Button onClick={handleAdd} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Recipe Ad
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// Product Ad Form
interface ProductAdFormProps {
  products: { id: string; name: string; imageUrl: string }[];
  existingProductIds: string[];
  onAdd: (ad: AdFormData) => void;
}

function ProductAdForm({ products, existingProductIds, onAdd }: ProductAdFormProps) {
  const [selectedProductId, setSelectedProductId] = useState("");
  const [placement, setPlacement] = useState<ProductPlacement>("ingredient_list");
  const [copy, setCopy] = useState("");

  const availableProducts = products.filter(
    (p) => !existingProductIds.includes(p.id)
  );
  const selectedProduct = products.find((p) => p.id === selectedProductId);

  const handleAdd = () => {
    if (!selectedProduct) return;

    onAdd({
      name: selectedProduct.name,
      creative: {
        kind: "product",
        productId: selectedProductId,
        placement,
        copy: copy || undefined,
      },
    });

    setSelectedProductId("");
    setCopy("");
  };

  if (availableProducts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No more products available to add
      </div>
    );
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Plus className="h-4 w-4" />
          Add Product Ad
        </div>

        <div className="space-y-2">
          <Label>Select Product</Label>
          <Select value={selectedProductId} onValueChange={setSelectedProductId}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a product..." />
            </SelectTrigger>
            <SelectContent>
              {availableProducts.map((product) => (
                <SelectItem key={product.id} value={product.id}>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    {product.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedProductId && (
          <>
            <div className="space-y-2">
              <Label>Placement</Label>
              <RadioGroup
                value={placement}
                onValueChange={(v) => setPlacement(v as ProductPlacement)}
              >
                {Object.entries(PRODUCT_PLACEMENTS).map(([key, config]) => (
                  <div
                    key={key}
                    className="flex items-start space-x-3 p-3 border rounded-lg"
                  >
                    <RadioGroupItem value={key} id={key} className="mt-1" />
                    <div>
                      <Label htmlFor={key} className="font-medium cursor-pointer">
                        {config.name}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {config.description}
                      </p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-copy">Ad Copy (Optional)</Label>
              <Textarea
                id="product-copy"
                placeholder="e.g., Make pasta night easier"
                value={copy}
                onChange={(e) => setCopy(e.target.value)}
                maxLength={150}
                rows={2}
              />
            </div>

            <Button onClick={handleAdd} className="w-full">
              <Plus className="mr-2 h-4 w-4" />
              Add Product Ad
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// Banner Ad Form
interface BannerAdFormProps {
  onAdd: (ad: AdFormData) => void;
}

function BannerAdForm({ onAdd }: BannerAdFormProps) {
  const [title, setTitle] = useState("");
  const [cta, setCta] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const isValid = title && cta && imageUrl && linkUrl;

  const handleAdd = () => {
    if (!isValid) return;

    onAdd({
      name: title,
      creative: {
        kind: "banner",
        title,
        cta,
        imageUrl,
        linkUrl,
      },
    });

    setTitle("");
    setCta("");
    setImageUrl("");
    setLinkUrl("");
  };

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Plus className="h-4 w-4" />
          Add Banner Ad
        </div>

        <div className="space-y-2">
          <Label htmlFor="banner-title">Banner Title *</Label>
          <Input
            id="banner-title"
            placeholder="e.g., Cook faster this week"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={30}
          />
          <p className="text-xs text-muted-foreground">
            {title.length}/30 characters
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="banner-cta">CTA Button Text *</Label>
          <Input
            id="banner-cta"
            placeholder="e.g., Shop Now, Learn More"
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            maxLength={20}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="banner-image">Banner Image URL *</Label>
          <Input
            id="banner-image"
            type="url"
            placeholder="https://..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Recommended size: 1200x628 pixels
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="banner-link">Link URL *</Label>
          <Input
            id="banner-link"
            placeholder="foodfix://... or https://..."
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Use foodfix:// for deep links or https:// for web links
          </p>
        </div>

        {imageUrl && (
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="border rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt="Banner preview"
                className="w-full h-32 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        )}

        <Button onClick={handleAdd} disabled={!isValid} className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          Add Banner Ad
        </Button>
      </CardContent>
    </Card>
  );
}

// Creative Summary Component
function AdCreativeSummary({ creative }: { creative: Creative }) {
  switch (creative.kind) {
    case "recipe":
      return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ChefHat className="h-3 w-3" />
          <span>Recipe Ad</span>
          {creative.headline && <span> - {creative.headline}</span>}
        </div>
      );
    case "product":
      return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Package className="h-3 w-3" />
          <span>
            {creative.placement === "ingredient_list"
              ? "Ingredient List"
              : "Shopping Match"}
          </span>
        </div>
      );
    case "banner":
      return (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ImageIcon className="h-3 w-3" />
          <span>Banner - {creative.cta}</span>
        </div>
      );
  }
}
