"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { IngredientLinker } from "./ingredient-linker";
import { ShopIngredientLinker } from "./shop-ingredient-linker";
import { productSchema, type ProductFormData } from "@/lib/schemas";
import type { Product } from "@/types";

interface ProductFormProps {
  initialData?: Product;
  prefillData?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function ProductForm({
  initialData,
  prefillData,
  onSubmit,
  onCancel,
  isLoading,
  disabled,
}: ProductFormProps) {
  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: initialData?.name || prefillData?.name || "",
      brandName: initialData?.brandName || prefillData?.brandName || "",
      imageUrl: initialData?.imageUrl || prefillData?.imageUrl || "",
      labelInfo: initialData?.labelInfo || prefillData?.labelInfo || "",
      allergens: initialData?.allergens || prefillData?.allergens || "",
      nutrition: initialData?.nutrition || prefillData?.nutrition || undefined,
      recommendedPrice: initialData?.recommendedPrice || prefillData?.recommendedPrice || undefined,
      currency: initialData?.currency || prefillData?.currency || "RON",
      externalLink: initialData?.externalLink || prefillData?.externalLink || "",
      linkedIngredientIds: initialData?.linkedIngredientIds || prefillData?.linkedIngredientIds || [],
      linkedShopIngredientIds: initialData?.linkedShopIngredientIds || prefillData?.linkedShopIngredientIds || [],
      status: initialData?.status || prefillData?.status || "draft",
    },
  });

  const imageUrl = form.watch("imageUrl");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Section 1: Identity */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Product Identity</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Lapte 3,7% 1,5 L"
                      {...field}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="brandName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Brand Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Zuzu"
                      {...field}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Section 2: Brand Image */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Brand Image</h3>
          <div className="flex gap-6">
            <div className="flex-1">
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://..."
                        {...field}
                        disabled={disabled}
                      />
                    </FormControl>
                    <FormDescription>
                      Product image used on the branded product page
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            {imageUrl && (
              <div className="w-24 h-24 rounded-lg overflow-hidden border bg-muted flex-shrink-0">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Section 3: Label Information */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Label Information</h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="labelInfo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Label Info</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Full product label text: ingredients, description, origin..."
                      rows={5}
                      {...field}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormDescription>
                    The complete product label information as it appears on the package
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="allergens"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Allergens</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Conține lapte (inclusiv lactoză). Poate conține urme de..."
                      rows={2}
                      {...field}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Section 4: Nutrition Facts */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">
            Nutrition Facts <span className="text-xs font-normal">(per 100g/100ml, optional)</span>
          </h3>
          <Card variant="glass-subtle">
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nutrition.energyKj"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Energy (kJ)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.energyKcal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Energy (kcal)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.fat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Fat (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.saturatedFat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Saturated Fat (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.carbohydrates"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Carbohydrates (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.sugars"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Sugars (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.protein"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Protein (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nutrition.salt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Salt (g)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.1"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Section 5: Pricing & Link */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Pricing & Link</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex gap-3">
              <div className="flex-1">
                <FormField
                  control={form.control}
                  name="recommendedPrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recommended Price</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="—"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                          disabled={disabled}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-24">
                <FormField
                  control={form.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Currency</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value || "RON"}
                        disabled={disabled}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="RON">RON</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="externalLink"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>External Link</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://your-brand.com/product"
                      {...field}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Section 6: Linking */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Ingredient Linking</h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="linkedIngredientIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>FoodFix Ingredients</FormLabel>
                  <FormControl>
                    <IngredientLinker
                      value={field.value}
                      onChange={field.onChange}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormDescription>
                    Link to FoodFix ingredients for promotion targeting
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="linkedShopIngredientIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Shop Products</FormLabel>
                  <FormControl>
                    <ShopIngredientLinker
                      value={field.value}
                      onChange={field.onChange}
                      disabled={disabled}
                    />
                  </FormControl>
                  <FormDescription>
                    Link to shop products (Kaufland, Lidl, Mega Image)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Section 7: Status */}
        <div className="flex items-end gap-6">
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="w-48">
                <FormLabel>Status</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={disabled}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" disabled={isLoading || disabled}>
            {isLoading ? "Saving..." : initialData ? "Update Product" : "Create Product"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
