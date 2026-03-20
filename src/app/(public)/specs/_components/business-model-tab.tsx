"use client";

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
  { id: "subscription-tiers", label: "Subscription Tiers" },
  { id: "supported-currencies", label: "Supported Currencies" },
  { id: "billing-model", label: "Billing Model" },
  { id: "exclusive-tier", label: "Exclusive Tier" },
];

const sectionClass = "scroll-mt-32";

export function BusinessModelTab() {
  return (
    <div className="space-y-12">
      <SectionToc sections={SECTIONS} />

      {/* Subscription Tiers */}
      <section id="subscription-tiers" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Subscription Tiers</h2>
        <p className="mt-2 text-muted-foreground">
          Invoice generation and spend tracking per organization. Payment frequency is configurable per brand.
        </p>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tier</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Key Features</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="secondary">Light</Badge>
                </TableCell>
                <TableCell>&euro;499 / month</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">Monthly</Badge>
                    <Badge variant="outline" className="text-xs">Quarterly</Badge>
                    <Badge variant="outline" className="text-xs">Half-yearly</Badge>
                    <Badge variant="outline" className="text-xs">Annual</Badge>
                  </div>
                </TableCell>
                <TableCell>Full platform access, self-serve campaigns, ads, analytics, org workspace, team management</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="default">Platinum</Badge>
                </TableCell>
                <TableCell>&euro;999 / month</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">Monthly</Badge>
                    <Badge variant="outline" className="text-xs">Quarterly</Badge>
                    <Badge variant="outline" className="text-xs">Half-yearly</Badge>
                    <Badge variant="outline" className="text-xs">Annual</Badge>
                  </div>
                </TableCell>
                <TableCell>Everything in Light + dedicated account manager, campaign strategy support, priority onboarding, performance optimization</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Badge variant="outline">Exclusive</Badge>
                </TableCell>
                <TableCell>
                  <span className="text-muted-foreground italic">Custom pricing per agreement</span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">Monthly</Badge>
                    <Badge variant="outline" className="text-xs">Quarterly</Badge>
                    <Badge variant="outline" className="text-xs">Half-yearly</Badge>
                    <Badge variant="outline" className="text-xs">Annual</Badge>
                  </div>
                </TableCell>
                <TableCell>Category ownership, ingredient cluster influence, premium placements, custom integrations, strategic partnership</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Supported Currencies */}
      <section id="supported-currencies" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Supported Currencies</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            { code: "EUR", symbol: "\u20ac", name: "Euro" },
            { code: "GBP", symbol: "\u00a3", name: "British Pound" },
            { code: "USD", symbol: "$", name: "US Dollar" },
            { code: "RON", symbol: "lei", name: "Romanian Leu" },
          ].map((c) => (
            <Badge key={c.code} variant="secondary" className="px-4 py-2 text-sm">
              {c.symbol} {c.code} &mdash; {c.name}
            </Badge>
          ))}
        </div>
      </section>

      <Separator />

      {/* Billing Model */}
      <section id="billing-model" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Billing Model</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { title: "Payment Frequency", desc: "Brands choose monthly, quarterly (Q), half-yearly (H), or annual billing. Frequency is set per organization and can differ across tiers." },
            { title: "Invoice Generation", desc: "Automatic invoices per billing period with PDF export. Invoices align to the chosen frequency cycle." },
            { title: "Spend Tracking", desc: "Real-time spend tracking per campaign, per channel. Budget pacing adjusts to the billing period length." },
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
      <section id="exclusive-tier" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Exclusive Tier &mdash; Deep Dive</h2>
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
            <p className="mt-2 text-sm italic text-muted-foreground">
              Technical details: see{" "}
              <a href="#category-ownership" className="text-primary underline underline-offset-2 hover:text-primary/80">
                Ad Engine &gt; Auction System &gt; Category Ownership
              </a>
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
