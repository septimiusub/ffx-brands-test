"use client";

import Link from "next/link";
import { ArrowRight, Eye, MousePointerClick, ShoppingCart, Megaphone } from "lucide-react";
import { CHANNELS, OBJECTIVES, getChannelRoutes } from "@/lib/promote-constants";
import type { CampaignObjective } from "@/types/promote";

const OBJECTIVE_ICONS: Record<CampaignObjective, typeof Eye> = {
  recipe_views: Eye,
  ingredient_taps: MousePointerClick,
  product_conversions: ShoppingCart,
  brand_awareness: Megaphone,
};

const CHANNEL_DETAILS: Record<string, { tagline: string; features: string[] }> = {
  recipe_ads: {
    tagline: "Put your recipes front and center in the FoodFix home feed — where millions of users discover their next meal.",
    features: [
      "Appear natively in the home feed",
      "Target by cuisine, diet, or audience",
      "Pay only when users view your recipe",
    ],
  },
  ingredient_ads: {
    tagline: "Reach shoppers at the moment of intent — right when they're browsing ingredients and building shopping lists.",
    features: [
      "Show up in ingredient lists & shopping matches",
      "Drive taps and product conversions",
      "Perfect for CPG and grocery brands",
    ],
  },
  media_ads: {
    tagline: "Build brand love with high-impact banners and sponsorships across the FoodFix experience.",
    features: [
      "Premium banner placements",
      "Custom creative with your brand assets",
      "Ideal for awareness and reach campaigns",
    ],
  },
};

const CHANNEL_GRADIENT: Record<string, string> = {
  recipe_ads: "from-orange-500 to-amber-500 dark:from-orange-500/20 dark:to-amber-500/20",
  ingredient_ads: "from-green-500 to-emerald-500 dark:from-green-500/20 dark:to-emerald-500/20",
  media_ads: "from-purple-500 to-violet-500 dark:from-purple-500/20 dark:to-violet-500/20",
};

const CHANNEL_BORDER_HOVER: Record<string, string> = {
  recipe_ads: "hover:border-orange-300 dark:hover:border-orange-500/30",
  ingredient_ads: "hover:border-green-300 dark:hover:border-green-500/30",
  media_ads: "hover:border-purple-300 dark:hover:border-purple-500/30",
};

export default function NewCampaignPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Create a Campaign</h1>
        <p className="text-muted-foreground">Choose a campaign type to get started</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {Object.values(CHANNELS).map((channel) => {
          const routes = getChannelRoutes(channel.id);
          const Icon = channel.icon;
          const details = CHANNEL_DETAILS[channel.id];
          const gradient = CHANNEL_GRADIENT[channel.id];
          const borderHover = CHANNEL_BORDER_HOVER[channel.id];

          return (
            <Link
              key={channel.id}
              href={routes.newCampaign}
              className={`group relative flex flex-col rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-200 ${borderHover} hover:shadow-lg`}
            >
              {/* Gradient header */}
              <div className={`flex items-center gap-3 rounded-t-xl bg-gradient-to-r ${gradient} px-6 py-5`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{channel.name}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col px-6 py-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {details.tagline}
                </p>

                {/* Features */}
                <ul className="mt-4 space-y-2">
                  {details.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Objectives */}
                <div className="mt-auto pt-5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Objectives
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {channel.objectives.map((obj) => {
                      const ObjIcon = OBJECTIVE_ICONS[obj];
                      return (
                        <span
                          key={obj}
                          className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium"
                        >
                          <ObjIcon className="h-3 w-3" />
                          {OBJECTIVES[obj].name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="border-t px-6 py-4">
                <span className="inline-flex items-center text-sm font-medium text-primary group-hover:underline">
                  Get started
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
