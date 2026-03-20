"use client";

import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { SectionToc } from "./section-toc";

const SECTIONS = [
  { id: "channel-overview", label: "Channel Overview" },
  { id: "targeting-system", label: "Targeting System" },
  { id: "bidding-strategies", label: "Bidding Strategies" },
  { id: "reach-estimation", label: "Reach Estimation" },
  { id: "campaign-lifecycle", label: "Campaign Lifecycle" },
  { id: "auction-logic", label: "Auction Logic" },
  { id: "product-matching", label: "Product Matching" },
  { id: "category-ownership", label: "Category Ownership" },
  { id: "attribution-model", label: "Attribution Model" },
];

const sectionClass = "scroll-mt-32";

export function AdEngineTab() {
  return (
    <div className="space-y-8">
      <SectionToc sections={SECTIONS} />

      <Accordion
        type="multiple"
        defaultValue={["channels-targeting", "campaigns-bidding", "auction-system", "measurement"]}
        className="space-y-4"
      >
        {/* ── Channels & Targeting ── */}
        <AccordionItem value="channels-targeting" className="rounded-lg border px-4">
          <AccordionTrigger className="text-lg font-semibold">
            Channels &amp; Targeting
          </AccordionTrigger>
          <AccordionContent className="space-y-12">
            {/* Channel Overview */}
            <section id="channel-overview" className={sectionClass}>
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
            <section id="targeting-system" className={sectionClass}>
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
          </AccordionContent>
        </AccordionItem>

        {/* ── Campaigns & Bidding ── */}
        <AccordionItem value="campaigns-bidding" className="rounded-lg border px-4">
          <AccordionTrigger className="text-lg font-semibold">
            Campaigns &amp; Bidding
          </AccordionTrigger>
          <AccordionContent className="space-y-12">
            {/* Bidding Strategies */}
            <section id="bidding-strategies" className={sectionClass}>
              <h2 className="text-2xl font-bold tracking-tight">Bidding Strategies</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Card variant="glass">
                  <CardHeader>
                    <CardTitle className="text-base">Manual CPT</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Set your own max cost per tap. Full control over bid amounts. Range: &euro;0.01 &ndash; &euro;10.00.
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
                Budget constraints: Daily budget &euro;5 &ndash; &euro;10,000. Default max bid: &euro;0.35.
              </p>
            </section>

            <Separator />

            {/* Reach Estimation */}
            <section id="reach-estimation" className={sectionClass}>
              <h2 className="text-2xl font-bold tracking-tight">Reach Estimation Algorithm</h2>
              <div className="mt-4 rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                <p className="text-muted-foreground">// For each selected country:</p>
                <p>baseReach = sum(BASE_REACH_PER_COUNTRY[country])</p>
                <br />
                <p className="text-muted-foreground">// Channel multipliers:</p>
                <p>recipe_ads: 0.8 | ingredient_ads: 0.6 | media_ads: 1.0</p>
                <br />
                <p className="text-muted-foreground">// Targeting narrowing (when audienceMode = &quot;specific&quot;):</p>
                <p>single device &rarr; iOS: &times;0.55, Android: &times;0.45</p>
                <p>single customer type &rarr; new: &times;0.4, returning: &times;0.6</p>
                <p>categories &rarr; &times;max(0.15, 1 - count &times; 0.1)</p>
                <br />
                <p className="text-muted-foreground">// Final range:</p>
                <p>min = baseReach &times; 0.7</p>
                <p>max = baseReach &times; 1.3</p>
              </div>
            </section>

            <Separator />

            {/* Campaign Lifecycle */}
            <section id="campaign-lifecycle" className={sectionClass}>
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
          </AccordionContent>
        </AccordionItem>

        {/* ── Auction System ── */}
        <AccordionItem value="auction-system" className="rounded-lg border px-4">
          <AccordionTrigger className="text-lg font-semibold">
            Auction System
          </AccordionTrigger>
          <AccordionContent className="space-y-12">
            {/* Auction & Ranking Logic */}
            <section id="auction-logic" className={sectionClass}>
              <h2 className="text-2xl font-bold tracking-tight">Auction &amp; Ranking Logic</h2>
              <Card variant="glass-primary" className="mt-4 ring-2 ring-primary/20">
                <CardContent className="pt-6">
                  <div className="rounded-lg bg-muted/50 p-4 text-center font-mono text-lg font-bold">
                    Score = Bid &times; Relevance &times; Performance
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
                  <CardTitle className="text-base">Channel &amp; Placement Nuances</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    The base formula applies across all channels, but the weight of each factor &mdash; and the competitive dynamics &mdash; differ significantly by channel and placement:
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
                          <TableCell>Competes with the organic Home algo &mdash; promoted recipes are interleaved, so relevance weight is high to avoid degrading feed quality.</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Recipe Ads</TableCell>
                          <TableCell>Explore / Search</TableCell>
                          <TableCell>Easier to surface &mdash; dedicated sponsored slots with less organic competition. Bid weight matters more here.</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Ingredient Ads</TableCell>
                          <TableCell>Ingredient List</TableCell>
                          <TableCell>Direct 1:1 match against a specific ingredient. Relevance is binary (maps or doesn&apos;t). Auction is per-ingredient slot.</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Ingredient Ads</TableCell>
                          <TableCell>Shopping Match</TableCell>
                          <TableCell>Shown during list-building. Multiple products can appear &mdash; less zero-sum, but position within the list is auctioned.</TableCell>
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
            <section id="product-matching" className={sectionClass}>
              <h2 className="text-2xl font-bold tracking-tight">Product Matching Logic</h2>
              <p className="mt-2 text-muted-foreground">
                For each ingredient in a recipe, the system resolves which product to display:
              </p>
              <div className="mt-4 space-y-3">
                {[
                  { step: 1, title: "Sponsored Products", desc: "Check if any active campaigns have sponsored products mapped to this ingredient. Run auction to rank." },
                  { step: 2, title: "Auction-Ranked Fallback", desc: "If multiple sponsored products exist, rank by auction score (Bid \u00d7 Relevance \u00d7 Performance). Show winner." },
                  { step: 3, title: "Organic / Default Product", desc: "If no sponsored products, show the organic default \u2014 either the most relevant mapped product or no product." },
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
            <section id="category-ownership" className={sectionClass}>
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
              <p className="mt-3 text-sm italic text-muted-foreground">
                Business context: see{" "}
                <a href="#exclusive-tier" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Business Model &gt; Exclusive Tier
                </a>
              </p>
            </section>
          </AccordionContent>
        </AccordionItem>

        {/* ── Measurement ── */}
        <AccordionItem value="measurement" className="rounded-lg border px-4">
          <AccordionTrigger className="text-lg font-semibold">
            Measurement
          </AccordionTrigger>
          <AccordionContent>
            {/* Attribution Model */}
            <section id="attribution-model" className={sectionClass}>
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
