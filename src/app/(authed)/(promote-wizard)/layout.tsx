"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrgGate } from "@/components/layout/org-gate";
import { PROMOTE_ROUTES } from "@/lib/promote-constants";

export default function PromoteWizardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OrgGate>
      <div className="relative flex h-svh flex-col bg-background">
        {/* Minimal top bar */}
        <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
          <span className="text-sm font-semibold tracking-tight">
            Campaign Studio
          </span>
          <Button variant="ghost" size="icon" asChild>
            <Link href={PROMOTE_ROUTES.hub}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Link>
          </Button>
        </header>

        {/* Full-page content */}
        <main className="flex-1 min-h-0">
          {children}
        </main>
      </div>
    </OrgGate>
  );
}
