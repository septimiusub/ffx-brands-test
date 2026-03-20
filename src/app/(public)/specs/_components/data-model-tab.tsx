"use client";

import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SectionToc } from "./section-toc";

const SECTIONS = [
  { id: "entity-overview", label: "Entity Overview" },
  { id: "entity-relationships", label: "Entity Relationships" },
  { id: "status-enums", label: "Status Enums" },
  { id: "commerce-mapping", label: "Commerce Mapping" },
  { id: "ingredient-graph", label: "Ingredient Graph" },
];

const sectionClass = "scroll-mt-32";

export function DataModelTab() {
  return (
    <div className="space-y-12">
      <SectionToc sections={SECTIONS} />

      {/* Entity Overview */}
      <section id="entity-overview" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Entity Overview</h2>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entity</TableHead>
                <TableHead>Key Fields</TableHead>
                <TableHead>Relationships</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { entity: "Organization", fields: "id, name, description, logoUrl, websiteUrl, contactEmail, defaultCountries, defaultCurrency", rels: "Has many Users (via Membership), Products, Recipes, Campaigns" },
                { entity: "User", fields: "id, email, name, memberships[]", rels: "Belongs to Organizations via Membership" },
                { entity: "Membership", fields: "orgId, role (admin|manager|analyst), status", rels: "Links User \u2194 Organization" },
                { entity: "Product", fields: "id, orgId, name, brandName, imageUrl, labelInfo, allergens, nutrition, linkedIngredientIds, linkedShopIngredientIds, orchestrationStatus, status", rels: "Belongs to Organization, maps to FoodFix Ingredients & Shop Ingredients" },
                { entity: "Recipe", fields: "id, orgId, title, imageUrl, description, content (ingredients[], steps[])", rels: "Belongs to Organization" },
                { entity: "Campaign", fields: "id, orgId, channel, name, objective, status, dailyBudget, totalBudget, currency, startDate, endDate, targeting, bidStrategy, maxBid", rels: "Belongs to Organization, has many Ads" },
                { entity: "Ad", fields: "id, campaignId, name, status, creative, metrics", rels: "Belongs to Campaign, has one Creative" },
                { entity: "Creative (union)", fields: "RecipeCreative: recipeId, headline, copy | ProductCreative: productId, placement, copy | BannerCreative: title, cta, imageUrl, linkUrl", rels: "Embedded in Ad, references Recipe or Product" },
                { entity: "FoodFix Ingredient", fields: "id, name, category, synonyms", rels: "Platform-owned, mapped by Products" },
                { entity: "Shop Ingredient", fields: "id, shopName, productName, productUrl", rels: "Linked to Products for retail mapping" },
                { entity: "Invoice", fields: "id, orgId, period, amount, currency, status, issuedAt, pdfUrl", rels: "Belongs to Organization" },
                { entity: "Metrics", fields: "impressions, taps, conversions, spend, byDay[]", rels: "Attached to Campaign and Ad" },
              ].map((row) => (
                <TableRow key={row.entity}>
                  <TableCell className="font-medium whitespace-nowrap">{row.entity}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.fields}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.rels}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Entity Relationships */}
      <section id="entity-relationships" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Entity Relationships</h2>
        <div className="mt-4 space-y-2">
          {[
            "Organization 1 \u2192 * User (via Membership)",
            "Organization 1 \u2192 * Product, Recipe, Campaign",
            "Campaign 1 \u2192 * Ad \u2192 1:1 Creative (Recipe | Product | Banner)",
            "Product * \u2194 * FoodFix Ingredient, Shop Ingredient",
          ].map((rel) => (
            <div key={rel} className="flex items-center gap-2 rounded-lg border bg-muted/30 px-4 py-2 font-mono text-sm">
              {rel}
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Status Enums */}
      <section id="status-enums" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Status Enums</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Campaign Status", values: ["draft", "pending_review", "active", "paused", "completed", "archived", "rejected"] },
            { name: "Ad Status", values: ["active", "paused", "pending_review", "rejected"] },
            { name: "Product Status", values: ["active", "draft", "archived"] },
            { name: "Membership Status", values: ["active", "pending", "blocked"] },
            { name: "Invoice Status", values: ["paid", "unpaid", "overdue"] },
          ].map((group) => (
            <Card key={group.name} variant="glass">
              <CardHeader>
                <CardTitle className="text-base">{group.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1">
                  {group.values.map((v) => (
                    <Badge key={v} variant="outline" className="text-xs">
                      {v}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Commerce / Retail Mapping */}
      <section id="commerce-mapping" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Commerce / Retail Mapping</h2>
        <p className="mt-2 text-muted-foreground">
          Products connect to real-world retail via Shop Ingredients.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-sm">
          <Badge variant="secondary">Product</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">ShopIngredient</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">Retailer</Badge>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge variant="outline">Kaufland</Badge>
          <Badge variant="outline">Carrefour</Badge>
          <Badge variant="outline">Wolt</Badge>
        </div>
        <div className="mt-4">
          <h4 className="font-semibold text-sm">Orchestration Status Flow</h4>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="secondary">none</Badge>
            <ArrowRight className="h-3 w-3 text-muted-foreground" />
            <Badge variant="secondary">pending</Badge>
            <ArrowRight className="h-3 w-3 text-muted-foreground" />
            <Badge variant="secondary">ready</Badge>
          </div>
        </div>
      </section>

      <Separator />

      {/* Ingredient Graph */}
      <section id="ingredient-graph" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Ingredient Graph</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Canonical Ingredients</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Platform-owned, curated ingredients with id, name, category, and synonyms. These are the source of truth.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Brand Product Mapping</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Brands map their products to canonical ingredients via <code className="rounded bg-muted px-1">linkedIngredientIds</code>. Multiple products can map to one ingredient.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Moderation Required</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                All product-to-ingredient mappings require moderation and validation before going live. Prevents spam and misattribution.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
