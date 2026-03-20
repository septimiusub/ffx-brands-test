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
  { id: "tech-stack", label: "Tech Stack" },
  { id: "auth-flow", label: "Auth Flow" },
  { id: "permission-matrix", label: "Permission Matrix" },
  { id: "data-flow", label: "Data Flow" },
  { id: "moderation-workflow", label: "Moderation Workflow" },
  { id: "event-tracking", label: "Event Tracking" },
  { id: "risks", label: "Risks" },
];

const sectionClass = "scroll-mt-32";

export function ArchitectureTab() {
  return (
    <div className="space-y-12">
      <SectionToc sections={SECTIONS} />

      {/* Tech Stack */}
      <section id="tech-stack" className={sectionClass}>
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
      <section id="auth-flow" className={sectionClass}>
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
      <section id="permission-matrix" className={sectionClass}>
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
      <section id="data-flow" className={sectionClass}>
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
              <Badge variant="outline">GraphQL &mdash; App consumption</Badge>
              <Badge variant="outline">REST &mdash; Admin operations</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Moderation Workflow */}
      <section id="moderation-workflow" className={sectionClass}>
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
      <section id="event-tracking" className={sectionClass}>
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
      <section id="risks" className={sectionClass}>
        <h2 className="text-2xl font-bold tracking-tight">Risks &amp; Considerations</h2>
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
