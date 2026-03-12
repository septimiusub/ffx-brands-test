"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Eye, Heart, MessageCircle, Share2, ChefHat, ShoppingCart } from "lucide-react";
import type { Creative, Ad } from "@/types/promote";

interface AdPreviewProps {
  creative: Creative;
  adName?: string;
}

export function AdPreviewDialog({ ad }: { ad: Ad }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="mr-2 h-4 w-4" />
          Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-sm p-0 overflow-hidden">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="text-sm">Ad Preview</DialogTitle>
        </DialogHeader>
        <div className="p-4">
          <PhoneMockup>
            <AdPreview creative={ad.creative} adName={ad.name} />
          </PhoneMockup>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function AdPreview({ creative, adName }: AdPreviewProps) {
  switch (creative.kind) {
    case "recipe":
      return <RecipeAdPreview creative={creative} adName={adName} />;
    case "product":
      return <ProductAdPreview creative={creative} adName={adName} />;
    case "banner":
      return <BannerAdPreview creative={creative} />;
  }
}

function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      {/* Phone frame */}
      <div className="rounded-[2rem] border-2 border-gray-700 bg-white overflow-hidden shadow-xl">
        {/* Notch */}
        <div className="flex justify-center pt-2 pb-1 bg-gray-50">
          <div className="w-20 h-5 bg-gray-800 rounded-full" />
        </div>
        {/* Screen content */}
        <div className="bg-gray-50 min-h-[380px] text-gray-900">
          {children}
        </div>
        {/* Home indicator */}
        <div className="flex justify-center py-2 bg-gray-50">
          <div className="w-28 h-1 bg-gray-300 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function RecipeAdPreview({
  creative,
  adName,
}: {
  creative: Extract<Creative, { kind: "recipe" }>;
  adName?: string;
}) {
  return (
    <div className="p-3 space-y-3">
      <div className="flex items-center gap-2 px-1">
        <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
          <ChefHat className="h-4 w-4 text-orange-600" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-900">FoodFix</p>
          <p className="text-[10px] text-gray-500">Home Feed</p>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden border border-gray-200">
        <div className="h-36 bg-gradient-to-br from-orange-200 to-amber-100 flex items-center justify-center">
          <ChefHat className="h-12 w-12 text-orange-400" />
        </div>
        <div className="p-3 bg-white">
          <Badge className="bg-amber-100 text-amber-800 text-[10px] mb-1.5 font-normal border-0">
            Sponsored
          </Badge>
          <p className="text-sm font-semibold text-gray-900">{adName || "Recipe"}</p>
          {creative.headline && (
            <p className="text-xs text-gray-600 mt-0.5">{creative.headline}</p>
          )}
          {creative.copy && (
            <p className="text-xs text-gray-500 mt-1">{creative.copy}</p>
          )}
          <div className="flex items-center gap-4 mt-2 pt-2 border-t border-gray-100">
            <Heart className="h-4 w-4 text-gray-400" />
            <MessageCircle className="h-4 w-4 text-gray-400" />
            <Share2 className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductAdPreview({
  creative,
  adName,
}: {
  creative: Extract<Creative, { kind: "product" }>;
  adName?: string;
}) {
  return (
    <div className="p-3 space-y-2">
      <div className="px-1">
        <p className="text-xs font-semibold text-gray-900">Ingredients</p>
        <p className="text-[10px] text-gray-500">Recipe: Pasta Carbonara</p>
      </div>
      {/* Regular ingredient */}
      <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100">
        <div className="h-8 w-8 rounded bg-gray-100" />
        <div className="flex-1">
          <p className="text-xs text-gray-700">Spaghetti</p>
          <p className="text-[10px] text-gray-400">200g</p>
        </div>
      </div>
      {/* Sponsored product */}
      <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-200">
        <div className="h-8 w-8 rounded bg-green-100 flex items-center justify-center">
          <ShoppingCart className="h-4 w-4 text-green-600" />
        </div>
        <div className="flex-1">
          <Badge className="bg-green-100 text-green-700 text-[10px] mb-0.5 font-normal border-0">
            Suggested
          </Badge>
          <p className="text-xs font-medium text-gray-900">{adName || "Product"}</p>
          {creative.copy && (
            <p className="text-[10px] text-gray-500">{creative.copy}</p>
          )}
        </div>
        <Button size="sm" className="h-7 text-[10px] bg-green-600 hover:bg-green-700">
          Add
        </Button>
      </div>
      {/* Another ingredient */}
      <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100">
        <div className="h-8 w-8 rounded bg-gray-100" />
        <div className="flex-1">
          <p className="text-xs text-gray-700">Eggs</p>
          <p className="text-[10px] text-gray-400">2 large</p>
        </div>
      </div>
    </div>
  );
}

function BannerAdPreview({
  creative,
}: {
  creative: Extract<Creative, { kind: "banner" }>;
}) {
  return (
    <div className="p-3 space-y-3">
      <div className="px-1">
        <p className="text-xs font-semibold text-gray-900">Discover</p>
      </div>
      {/* Banner slot */}
      <div className="rounded-xl overflow-hidden border border-gray-200">
        {creative.imageUrl ? (
          <div className="h-32 bg-gradient-to-r from-purple-200 to-blue-200 relative">
            <img
              src={creative.imageUrl}
              alt={creative.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        ) : (
          <div className="h-32 bg-gradient-to-r from-purple-200 to-blue-200" />
        )}
        <div className="p-3 bg-white">
          <Badge className="bg-purple-100 text-purple-800 text-[10px] mb-1.5 font-normal border-0">
            Sponsored
          </Badge>
          <p className="text-sm font-semibold text-gray-900">{creative.title}</p>
          <Button size="sm" className="mt-2 h-7 text-xs w-full">
            {creative.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
