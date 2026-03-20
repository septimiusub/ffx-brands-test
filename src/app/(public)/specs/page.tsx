"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { BusinessModelTab } from "./_components/business-model-tab";
import { AdEngineTab } from "./_components/ad-engine-tab";
import { DataModelTab } from "./_components/data-model-tab";
import { ArchitectureTab } from "./_components/architecture-tab";

// Map section IDs to their parent tab value
const SECTION_TO_TAB: Record<string, string> = {
  // Business Model
  "subscription-tiers": "business",
  "supported-currencies": "business",
  "billing-model": "business",
  "exclusive-tier": "business",
  // Ad Engine
  "channel-overview": "adengine",
  "targeting-system": "adengine",
  "bidding-strategies": "adengine",
  "reach-estimation": "adengine",
  "campaign-lifecycle": "adengine",
  "auction-logic": "adengine",
  "product-matching": "adengine",
  "category-ownership": "adengine",
  "attribution-model": "adengine",
  // Data Model
  "entity-overview": "datamodel",
  "entity-relationships": "datamodel",
  "status-enums": "datamodel",
  "commerce-mapping": "datamodel",
  "ingredient-graph": "datamodel",
  // Architecture
  "tech-stack": "architecture",
  "auth-flow": "architecture",
  "permission-matrix": "architecture",
  "data-flow": "architecture",
  "moderation-workflow": "architecture",
  "event-tracking": "architecture",
  "risks": "architecture",
};

const TAB_VALUES = ["business", "adengine", "datamodel", "architecture"] as const;

export default function SpecsPage() {
  const [activeTab, setActiveTab] = useState("business");

  // On mount: read hash, resolve tab, scroll
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    // Check if hash is a tab name
    if ((TAB_VALUES as readonly string[]).includes(hash)) {
      setActiveTab(hash);
      return;
    }

    // Check if hash is a section ID
    const tab = SECTION_TO_TAB[hash];
    if (tab) {
      setActiveTab(tab);
      // Delay scroll to allow tab content to render
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      });
    }
  }, []);

  // Listen for hash changes (cross-reference clicks)
  useEffect(() => {
    function onHashChange() {
      const hash = window.location.hash.slice(1);
      if (!hash) return;

      if ((TAB_VALUES as readonly string[]).includes(hash)) {
        setActiveTab(hash);
        return;
      }

      const tab = SECTION_TO_TAB[hash];
      if (tab) {
        setActiveTab(tab);
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
          }, 100);
        });
      }
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value);
    window.history.replaceState(null, "", `#${value}`);
  }, []);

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
            Internal reference for the FoodFix Brands system &mdash; business model, ad engine, data model, and architecture.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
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
