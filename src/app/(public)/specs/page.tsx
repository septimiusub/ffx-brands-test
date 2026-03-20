"use client";

import Link from "next/link";
import {
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// ─── Tab 1: Business Model ───────────────────────────────────────────────────

function BusinessModelTab() {
  return (
    <div className="space-y-12">
      {/* Subscription Tiers */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Subscription Tiers</h2>
        <p className="mt-2 text-muted-foreground">
          Monthly billing. Invoice generation and spend tracking per organization.
        </p>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tier</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Key Features</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="secondary">Light</Badge>
                </TableCell>
                <TableCell>€499 / month</TableCell>
                <TableCell>Full platform access, self-serve campaigns, ads, analytics, org workspace, team management</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="default">Platinum</Badge>
                </TableCell>
                <TableCell>€999 / month</TableCell>
                <TableCell>Everything in Light + dedicated account manager, campaign strategy support, priority onboarding, performance optimization</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="outline">Exclusive</Badge>
                </TableCell>
                <TableCell>From €9,999+ / month</TableCell>
                <TableCell>Category ownership, ingredient cluster influence, premium placements, custom integrations, strategic partnership</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Supported Currencies */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Supported Currencies</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            { code: "EUR", symbol: "€", name: "Euro" },
            { code: "GBP", symbol: "£", name: "British Pound" },
            { code: "USD", symbol: "$", name: "US Dollar" },
            { code: "RON", symbol: "lei", name: "Romanian Leu" },
          ].map((c) => (
            <Badge key={c.code} variant="secondary" className="px-4 py-2 text-sm">
              {c.symbol} {c.code} — {c.name}
            </Badge>
          ))}
        </div>
      </section>

      <Separator />

      {/* Billing Model */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Billing Model</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { title: "Monthly Billing", desc: "All tiers billed monthly. No annual lock-in." },
            { title: "Invoice Generation", desc: "Automatic invoices per billing period with PDF export." },
            { title: "Spend Tracking", desc: "Real-time spend tracking per campaign, per channel." },
          ].map((item) => (
            <Card key={item.title} variant="glass">
              <CardHeader>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Exclusive Tier Deep-Dive */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Exclusive Tier — Deep Dive</h2>
        <Card variant="glass-primary" className="mt-4 ring-2 ring-primary/20">
          <CardContent className="pt-6 space-y-4">
            <p className="text-muted-foreground">
              The Exclusive tier is designed for category leaders who want to own their ingredient space on FoodFix.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="font-semibold">Category Ownership</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Own a product category (e.g., &quot;Olive Oil&quot;). Your brand becomes the default for that ingredient cluster across the platform.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Ingredient Clusters</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Define clusters of related ingredients your products map to. When any ingredient in the cluster appears, your product is prioritized.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Priority Ranking Boost</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your products receive a ranking boost in the auction, increasing visibility without raising bids.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Exclusivity Rules</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Optional: block competing brands from appearing alongside your products in owned categories. Full exclusivity available at higher tiers.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

// ─── Tab 2: Ad Engine & Channels ─────────────────────────────────────────────

function AdEngineTab() {
  return (
    <div className="space-y-12">
      {/* Channel Overview */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Channel Overview</h2>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Channel</TableHead>
                <TableHead>Objective(s)</TableHead>
                <TableHead>Creative Type</TableHead>
                <TableHead>Placements</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Recipe Ads</TableCell>
                <TableCell>
                  <Badge variant="secondary">recipe_views</Badge>
                </TableCell>
                <TableCell>Recipe Creative</TableCell>
                <TableCell>Search, Explore, Home Feed</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Ingredient Ads</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary">ingredient_taps</Badge>
                    <Badge variant="secondary">product_conversions</Badge>
                  </div>
                </TableCell>
                <TableCell>Product Creative</TableCell>
                <TableCell>Ingredient List, Shopping Match</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Media Ads</TableCell>
                <TableCell>
                  <Badge variant="secondary">brand_awareness</Badge>
                </TableCell>
                <TableCell>Banner Creative</TableCell>
                <TableCell>Home Feed, Explore, Cook Now</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Targeting System */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Targeting System</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Audience Mode</CardTitle></CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Badge variant="secondary">all</Badge>
                <Badge variant="secondary">specific</Badge>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Devices</CardTitle></CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Badge variant="secondary">iOS</Badge>
                <Badge variant="secondary">Android</Badge>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Customer Types</CardTitle></CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Badge variant="secondary">new</Badge>
                <Badge variant="secondary">returning</Badge>
              </div>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Categories</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">Breakfast</Badge>
                <Badge variant="outline" className="text-xs">Lunch</Badge>
                <Badge variant="outline" className="text-xs">Dinner</Badge>
                <Badge variant="outline" className="text-xs">Vegetables</Badge>
                <Badge variant="outline" className="text-xs">Dairy</Badge>
                <Badge variant="outline" className="text-xs">+10 more</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Bidding Strategies */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Bidding Strategies</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-base">Manual CPT</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Set your own max cost per tap. Full control over bid amounts. Range: €0.01 – €10.00.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-base">Maximize Taps</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Auto-optimize bids to get the most taps within your daily budget. The system adjusts bids in real-time.
              </p>
            </CardContent>
          </Card>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Budget constraints: Daily budget €5 – €10,000. Default max bid: €0.35.
        </p>
      </section>

      <Separator />

      {/* Reach Estimation */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Reach Estimation Algorithm</h2>
        <div className="mt-4 rounded-lg border bg-muted/50 p-4 font-mono text-sm">
          <p className="text-muted-foreground">// For each selected country:</p>
          <p>baseReach = sum(BASE_REACH_PER_COUNTRY[country])</p>
          <br />
          <p className="text-muted-foreground">// Channel multipliers:</p>
          <p>recipe_ads: 0.8 | ingredient_ads: 0.6 | media_ads: 1.0</p>
          <br />
          <p className="text-muted-foreground">// Targeting narrowing (when audienceMode = &quot;specific&quot;):</p>
          <p>single device → iOS: ×0.55, Android: ×0.45</p>
          <p>single customer type → new: ×0.4, returning: ×0.6</p>
          <p>categories → ×max(0.15, 1 - count × 0.1)</p>
          <br />
          <p className="text-muted-foreground">// Final range:</p>
          <p>min = baseReach × 0.7</p>
          <p>max = baseReach × 1.3</p>
        </div>
      </section>

      <Separator />

      {/* Campaign Lifecycle */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Campaign Lifecycle</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {[
            { status: "draft", variant: "secondary" as const },
            { status: "pending_review", variant: "secondary" as const },
            { status: "active", variant: "default" as const },
            { status: "paused", variant: "secondary" as const },
            { status: "completed", variant: "secondary" as const },
            { status: "archived", variant: "outline" as const },
          ].map((s, i, arr) => (
            <div key={s.status} className="flex items-center gap-2">
              <Badge variant={s.variant}>{s.status}</Badge>
              {i < arr.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span>Rejection branch:</span>
          <Badge variant="secondary">pending_review</Badge>
          <ArrowRight className="h-3 w-3" />
          <Badge variant="destructive">rejected</Badge>
          <ArrowRight className="h-3 w-3" />
          <span>(requires edit + resubmit)</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Active campaigns can be paused and resumed. Completed campaigns can be archived but not reactivated.
        </p>
      </section>

      <Separator />

      {/* Auction & Ranking Logic */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Auction & Ranking Logic</h2>
        <Card variant="glass-primary" className="mt-4 ring-2 ring-primary/20">
          <CardContent className="pt-6">
            <div className="rounded-lg bg-muted/50 p-4 text-center font-mono text-lg font-bold">
              Score = Bid × Relevance × Performance
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div>
                <h4 className="font-semibold">Bid</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  The brand&apos;s max CPC/CPT bid for the placement. Higher bids increase score but cost more.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Relevance</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ingredient match quality + context signal. How well the product maps to the ingredient and user intent.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Performance</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Historical CTR and conversion rate. Better-performing ads get a natural ranking advantage.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Winner = highest score. When multiple brands target the same ingredient or placement, the auction determines which creative is shown.
            </p>
          </CardContent>
        </Card>

        {/* Channel × Placement nuance */}
        <Card variant="glass" className="mt-4">
          <CardHeader>
            <CardTitle className="text-base">Channel & Placement Nuances</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              The base formula applies across all channels, but the weight of each factor — and the competitive dynamics — differ significantly by channel and placement:
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Channel</TableHead>
                    <TableHead>Placement</TableHead>
                    <TableHead>Auction Behavior</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Recipe Ads</TableCell>
                    <TableCell>Home Feed</TableCell>
                    <TableCell>Competes with the organic Home algo — promoted recipes are interleaved, so relevance weight is high to avoid degrading feed quality.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Recipe Ads</TableCell>
                    <TableCell>Explore / Search</TableCell>
                    <TableCell>Easier to surface — dedicated sponsored slots with less organic competition. Bid weight matters more here.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Ingredient Ads</TableCell>
                    <TableCell>Ingredient List</TableCell>
                    <TableCell>Direct 1:1 match against a specific ingredient. Relevance is binary (maps or doesn&apos;t). Auction is per-ingredient slot.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Ingredient Ads</TableCell>
                    <TableCell>Shopping Match</TableCell>
                    <TableCell>Shown during list-building. Multiple products can appear — less zero-sum, but position within the list is auctioned.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Media Ads</TableCell>
                    <TableCell>Home / Explore / Cook Now</TableCell>
                    <TableCell>Standard display auction. Cook Now placements have stricter frequency caps to avoid disrupting the cooking experience.</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <p className="italic">
              Note: The current implementation uses the unified formula above. Per-channel weighting and placement-specific auction rules are planned for a future iteration.
            </p>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Product Matching Logic */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Product Matching Logic</h2>
        <p className="mt-2 text-muted-foreground">
          For each ingredient in a recipe, the system resolves which product to display:
        </p>
        <div className="mt-4 space-y-3">
          {[
            { step: 1, title: "Sponsored Products", desc: "Check if any active campaigns have sponsored products mapped to this ingredient. Run auction to rank." },
            { step: 2, title: "Auction-Ranked Fallback", desc: "If multiple sponsored products exist, rank by auction score (Bid × Relevance × Performance). Show winner." },
            { step: 3, title: "Organic / Default Product", desc: "If no sponsored products, show the organic default — either the most relevant mapped product or no product." },
          ].map((item) => (
            <div key={item.step} className="flex gap-4 rounded-lg border bg-muted/30 p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                {item.step}
              </div>
              <div>
                <h4 className="font-semibold">{item.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Category Ownership */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Category Ownership</h2>
        <p className="mt-2 text-muted-foreground">Exclusive tier only. Allows brands to own ingredient categories.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Ingredient Clusters</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Define groups of related canonical ingredients (e.g., &quot;Olive Oil&quot; + &quot;Extra Virgin Olive Oil&quot; + &quot;Cooking Oil&quot;).
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Priority Ranking Boost</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Products in owned categories get an automatic score multiplier in the auction.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Optional Exclusivity</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Block competing brands from appearing in owned ingredient slots. Requires Exclusive tier agreement.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Attribution Model */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Attribution Model</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Session-Based</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Attribution is tracked per user session. All conversions within a session are attributed to the last ad interaction.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Configurable Window</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Default: 24-hour window. Conversions within the window after ad interaction are attributed to the campaign.
              </p>
            </CardContent>
          </Card>
          <Card variant="glass">
            <CardHeader><CardTitle className="text-base">Conversion Events</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1">
                <Badge variant="secondary">add_to_list</Badge>
                <Badge variant="secondary">checkout_start</Badge>
                <Badge variant="secondary">purchase</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

// ─── Tab 3: Data Model ───────────────────────────────────────────────────────

function DataModelTab() {
  return (
    <div className="space-y-12">
      {/* Entity Overview */}
      <section>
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
                { entity: "Membership", fields: "orgId, role (admin|manager|analyst), status", rels: "Links User ↔ Organization" },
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
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Entity Relationships</h2>
        <div className="mt-4 space-y-2">
          {[
            "Organization 1 → * User (via Membership)",
            "Organization 1 → * Product, Recipe, Campaign",
            "Campaign 1 → * Ad → 1:1 Creative (Recipe | Product | Banner)",
            "Product * ↔ * FoodFix Ingredient, Shop Ingredient",
          ].map((rel) => (
            <div key={rel} className="flex items-center gap-2 rounded-lg border bg-muted/30 px-4 py-2 font-mono text-sm">
              {rel}
            </div>
          ))}
        </div>
      </section>

      <Separator />

      {/* Status Enums */}
      <section>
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
      <section>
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
      <section>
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

// ─── Tab 4: Architecture ─────────────────────────────────────────────────────

function ArchitectureTab() {
  return (
    <div className="space-y-12">
      {/* Tech Stack */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Tech Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4",
            "shadcn/ui", "Radix UI", "Recharts", "Zod", "localStorage (current)",
          ].map((tech) => (
            <Badge key={tech} variant="secondary" className="px-3 py-1.5 text-sm">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      <Separator />

      {/* Auth Flow */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Auth Flow</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-sm">
          <Badge variant="secondary">Login</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">Session (localStorage)</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">AuthProvider</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">OrgProvider</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="default">Active Org Context</Badge>
        </div>
      </section>

      <Separator />

      {/* Permission Matrix */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Permission Matrix</h2>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Admin</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Analyst</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { resource: "Dashboard", admin: "view", manager: "view", analyst: "view" },
                { resource: "Products", admin: "crud", manager: "crud", analyst: "view" },
                { resource: "Recipes", admin: "crud", manager: "crud", analyst: "view" },
                { resource: "Promotions", admin: "crud", manager: "crud", analyst: "view" },
                { resource: "Users", admin: "crud", manager: "none", analyst: "none" },
                { resource: "Billing", admin: "view", manager: "none", analyst: "none" },
                { resource: "Org Settings", admin: "edit", manager: "none", analyst: "none" },
              ].map((row) => (
                <TableRow key={row.resource}>
                  <TableCell className="font-medium">{row.resource}</TableCell>
                  {[row.admin, row.manager, row.analyst].map((perm, i) => (
                    <TableCell key={i}>
                      <Badge
                        variant={perm === "crud" ? "default" : perm === "none" ? "outline" : "secondary"}
                      >
                        {perm}
                      </Badge>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Data Flow */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Data Flow</h2>
        <Card variant="glass" className="mt-4">
          <CardContent className="pt-6 space-y-3">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Current:</strong> All data is stored in localStorage with seed data loaded on first visit. AuthProvider and OrgProvider manage session state via React Context.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">API-Ready:</strong> The codebase is structured for easy migration to a backend. Planned architecture:
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">GraphQL — App consumption</Badge>
              <Badge variant="outline">REST — Admin operations</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Moderation Workflow */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Moderation Workflow</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Draft</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="secondary">Submitted</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="default">Approved</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="default">Active</Badge>
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span>Rejection path:</span>
          <Badge variant="secondary">Submitted</Badge>
          <ArrowRight className="h-3 w-3" />
          <Badge variant="destructive">Rejected</Badge>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Includes content validation and brand safety checks before any creative goes live.
        </p>
      </section>

      <Separator />

      {/* Event Tracking */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Event Tracking</h2>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Fields</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { event: "impression", fields: "user_id, session_id, timestamp, placement, asset_id, campaign_id" },
                { event: "click", fields: "user_id, session_id, timestamp, placement, asset_id, campaign_id" },
                { event: "recipe_open", fields: "user_id, session_id, timestamp, recipe_id, campaign_id" },
                { event: "add_to_list", fields: "user_id, session_id, timestamp, product_id, ingredient_id, campaign_id" },
                { event: "checkout_start", fields: "user_id, session_id, timestamp, basket_id, campaign_id" },
              ].map((row) => (
                <TableRow key={row.event}>
                  <TableCell>
                    <Badge variant="secondary">{row.event}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground font-mono">{row.fields}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Risks & Considerations */}
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Risks & Considerations</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            { title: "Ingredient Duplication", desc: "Multiple canonical ingredients may represent the same real-world ingredient. Requires ongoing deduplication and synonym management." },
            { title: "Ranking Quality", desc: "Poor ranking logic leads to irrelevant product suggestions, degrading user trust and cooking experience." },
            { title: "Ad Aggressiveness in Cook Mode", desc: "Over-aggressive ads during active cooking (Cook Now) can drive user churn. Requires frequency caps and placement sensitivity." },
            { title: "Attribution Weakness", desc: "Session-based attribution may undercount conversions that span multiple sessions. Weak attribution erodes brand trust in the platform." },
          ].map((risk) => (
            <Card key={risk.title} variant="glass">
              <CardHeader>
                <CardTitle className="text-base">{risk.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{risk.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function SpecsPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--glass-bg-heavy)] backdrop-blur-[var(--glass-blur-lg)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <UtensilsCrossed className="h-4 w-4" />
              </div>
              <span className="text-lg font-semibold">FoodFix</span>
            </Link>
            <Badge variant="secondary" className="ml-1">
              Brands
            </Badge>
            <Badge variant="outline" className="ml-1">
              Specs
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Book a Demo</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="border-b border-[var(--glass-border)] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Specs
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Internal reference for the FoodFix Brands system — business model, ad engine, data model, and architecture.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Tabs defaultValue="business" className="w-full">
          <div className="sticky top-16 z-40 -mx-6 border-b border-[var(--glass-border)] bg-[var(--glass-bg-heavy)] px-6 backdrop-blur-[var(--glass-blur-lg)]">
            <TabsList className="h-12 w-full justify-start gap-2 rounded-none border-none bg-transparent p-0">
              <TabsTrigger value="business" className="data-[state=active]:bg-primary/10">
                Business Model
              </TabsTrigger>
              <TabsTrigger value="adengine" className="data-[state=active]:bg-primary/10">
                Ad Engine
              </TabsTrigger>
              <TabsTrigger value="datamodel" className="data-[state=active]:bg-primary/10">
                Data Model
              </TabsTrigger>
              <TabsTrigger value="architecture" className="data-[state=active]:bg-primary/10">
                Architecture
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="pt-8">
            <TabsContent value="business">
              <BusinessModelTab />
            </TabsContent>
            <TabsContent value="adengine">
              <AdEngineTab />
            </TabsContent>
            <TabsContent value="datamodel">
              <DataModelTab />
            </TabsContent>
            <TabsContent value="architecture">
              <ArchitectureTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--glass-border)] py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4" />
            <span>FoodFix Brands</span>
          </div>
          <p>&copy; {new Date().getFullYear()} FoodFix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
