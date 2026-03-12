"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowLeft,
  Pencil,
  MoreHorizontal,
  Pause,
  Play,
  Copy,
  Archive,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { CampaignStatusBadge } from "../shared/campaign-status-badge";
import { ChannelBadge } from "../shared/channel-badge";
import type { Campaign, CampaignStatus } from "@/types/promote";

interface CampaignDetailHeaderProps {
  campaign: Campaign;
  backHref: string;
  editHref: string;
  onStatusChange?: (status: CampaignStatus) => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

export function CampaignDetailHeader({
  campaign,
  backHref,
  editHref,
  onStatusChange,
  onDuplicate,
  onDelete,
  canEdit = false,
  canDelete = false,
}: CampaignDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-4">
        <Button variant="ghost" size="icon" asChild className="mt-1">
          <Link href={backHref}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ChannelBadge channel={campaign.channel} />
            <CampaignStatusBadge status={campaign.status} />
          </div>
          <h1 className="text-2xl font-bold">{campaign.name}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {campaign.ads.length} ad{campaign.ads.length !== 1 ? "s" : ""} •{" "}
            {campaign.countries.join(", ")}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 ml-12 sm:ml-0">
        {canEdit && (
          <>
            <Button variant="outline" asChild>
              <Link href={editHref}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {campaign.status === "active" && (
                  <DropdownMenuItem onClick={() => onStatusChange?.("paused")}>
                    <Pause className="mr-2 h-4 w-4" />
                    Pause Campaign
                  </DropdownMenuItem>
                )}
                {campaign.status === "paused" && (
                  <DropdownMenuItem onClick={() => onStatusChange?.("active")}>
                    <Play className="mr-2 h-4 w-4" />
                    Resume Campaign
                  </DropdownMenuItem>
                )}
                {campaign.status === "draft" && (
                  <DropdownMenuItem
                    onClick={() => onStatusChange?.("pending_review")}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Submit for Review
                  </DropdownMenuItem>
                )}
                {campaign.status === "rejected" && (
                  <DropdownMenuItem asChild>
                    <Link href={editHref}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit & Resubmit
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={onDuplicate}>
                  <Copy className="mr-2 h-4 w-4" />
                  Duplicate
                </DropdownMenuItem>
                {campaign.status !== "rejected" && campaign.status !== "archived" && (
                  <DropdownMenuItem
                    onClick={() => onStatusChange?.("rejected" as CampaignStatus)}
                    className="text-red-500"
                  >
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Simulate Rejection
                  </DropdownMenuItem>
                )}
                {campaign.status !== "archived" && (
                  <DropdownMenuItem onClick={() => onStatusChange?.("archived")}>
                    <Archive className="mr-2 h-4 w-4" />
                    Archive
                  </DropdownMenuItem>
                )}
                {canDelete && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={onDelete}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  );
}
