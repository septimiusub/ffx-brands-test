"use client";

import Link from "next/link";
import { AlertTriangle, Pencil, ExternalLink } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { Campaign } from "@/types/promote";

interface RejectionNoticeProps {
  campaign: Campaign;
  editHref: string;
}

export function RejectionNotice({ campaign, editHref }: RejectionNoticeProps) {
  if (campaign.status !== "rejected") return null;

  return (
    <Alert variant="destructive" className="border-red-500/50 bg-red-500/10">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Campaign Rejected</AlertTitle>
      <AlertDescription className="mt-2 space-y-3">
        {campaign.rejectionReason && (
          <p className="text-sm">{campaign.rejectionReason}</p>
        )}
        {campaign.rejectedAt && (
          <p className="text-xs text-muted-foreground">
            Rejected on{" "}
            {new Date(campaign.rejectedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        )}
        <div className="flex gap-2 pt-1">
          <Button size="sm" asChild>
            <Link href={editHref}>
              <Pencil className="mr-2 h-3 w-3" />
              Edit & Resubmit
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a href="#" onClick={(e) => e.preventDefault()}>
              <ExternalLink className="mr-2 h-3 w-3" />
              View Ad Policies
            </a>
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
