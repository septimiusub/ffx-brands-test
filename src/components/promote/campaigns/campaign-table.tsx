"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MoreHorizontal,
  Eye,
  Pause,
  Play,
  Copy,
  Archive,
  Trash2,
  Search,
} from "lucide-react";
import { CampaignStatusBadge } from "../shared/campaign-status-badge";
import { ChannelBadge } from "../shared/channel-badge";
import { getChannelRoutes, PROMOTE_ROUTES, CHANNELS } from "@/lib/promote-constants";
import type { Campaign, CampaignStatus, AdChannel } from "@/types/promote";

interface CampaignTableProps {
  campaigns: Campaign[];
  channel?: AdChannel;
  onStatusChange?: (id: string, status: CampaignStatus) => void;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

type FilterStatus = "all" | CampaignStatus;

const STATUS_FILTERS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "draft", label: "Draft" },
  { value: "pending_review", label: "Pending" },
  { value: "rejected", label: "Rejected" },
];

function formatCurrency(amount: number, currency: string = "EUR"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function calculateCtr(impressions: number, taps: number): string {
  if (impressions === 0) return "-";
  return ((taps / impressions) * 100).toFixed(2) + "%";
}

type ChannelFilter = "all" | AdChannel;

const CHANNEL_FILTERS: { value: ChannelFilter; label: string }[] = [
  { value: "all", label: "All Channels" },
  ...Object.values(CHANNELS).map((ch) => ({ value: ch.id as ChannelFilter, label: ch.name })),
];

export function CampaignTable({
  campaigns,
  channel,
  onStatusChange,
  onDuplicate,
  onDelete,
  canEdit = false,
  canDelete = false,
}: CampaignTableProps) {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const allChannelsMode = !channel;

  function getCampaignHref(campaign: Campaign) {
    if (allChannelsMode) {
      return PROMOTE_ROUTES.campaigns.campaign(campaign.id);
    }
    return getChannelRoutes(channel).campaign(campaign.id);
  }

  const filteredCampaigns = campaigns.filter((c) => {
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChannel = !allChannelsMode || channelFilter === "all" || c.channel === channelFilter;
    return matchesStatus && matchesSearch && matchesChannel;
  });

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredCampaigns.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredCampaigns.map((c) => c.id)));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as FilterStatus)}>
          <TabsList>
            {STATUS_FILTERS.map((filter) => {
              const count =
                filter.value === "all"
                  ? campaigns.length
                  : campaigns.filter((c) => c.status === filter.value).length;
              return (
                <TabsTrigger key={filter.value} value={filter.value}>
                  {filter.label}
                  {count > 0 && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      ({count})
                    </span>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          {allChannelsMode && (
            <Tabs value={channelFilter} onValueChange={(v) => setChannelFilter(v as ChannelFilter)}>
              <TabsList>
                {CHANNEL_FILTERS.map((filter) => (
                  <TabsTrigger key={filter.value} value={filter.value}>
                    {filter.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          )}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search campaigns..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </div>

      <div className="rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] shadow-[var(--glass-shadow-inset)]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={
                    filteredCampaigns.length > 0 &&
                    selectedIds.size === filteredCampaigns.length
                  }
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead>Campaign</TableHead>
              {allChannelsMode && <TableHead>Channel</TableHead>}
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Budget</TableHead>
              <TableHead className="text-right">Spend</TableHead>
              <TableHead className="text-right">Impressions</TableHead>
              <TableHead className="text-right">CTR</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCampaigns.length === 0 ? (
              <TableRow>
                <TableCell colSpan={allChannelsMode ? 9 : 8} className="text-center py-8">
                  <p className="text-muted-foreground">No campaigns found</p>
                </TableCell>
              </TableRow>
            ) : (
              filteredCampaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedIds.has(campaign.id)}
                      onCheckedChange={() => toggleSelect(campaign.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Link
                      href={getCampaignHref(campaign)}
                      className="font-medium hover:underline"
                    >
                      {campaign.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {campaign.ads.length} ad{campaign.ads.length !== 1 ? "s" : ""}
                    </p>
                  </TableCell>
                  {allChannelsMode && (
                    <TableCell>
                      <ChannelBadge channel={campaign.channel} showIcon />
                    </TableCell>
                  )}
                  <TableCell>
                    <CampaignStatusBadge status={campaign.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(campaign.dailyBudget, campaign.currency)}/day
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(campaign.metrics.spend, campaign.currency)}
                  </TableCell>
                  <TableCell className="text-right">
                    {campaign.metrics.impressions.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {calculateCtr(campaign.metrics.impressions, campaign.metrics.taps)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={getCampaignHref(campaign)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        {canEdit && (
                          <>
                            <DropdownMenuSeparator />
                            {campaign.status === "active" && (
                              <DropdownMenuItem
                                onClick={() => onStatusChange?.(campaign.id, "paused")}
                              >
                                <Pause className="mr-2 h-4 w-4" />
                                Pause
                              </DropdownMenuItem>
                            )}
                            {campaign.status === "paused" && (
                              <DropdownMenuItem
                                onClick={() => onStatusChange?.(campaign.id, "active")}
                              >
                                <Play className="mr-2 h-4 w-4" />
                                Resume
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => onDuplicate?.(campaign.id)}
                            >
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            {campaign.status !== "archived" && (
                              <DropdownMenuItem
                                onClick={() => onStatusChange?.(campaign.id, "archived")}
                              >
                                <Archive className="mr-2 h-4 w-4" />
                                Archive
                              </DropdownMenuItem>
                            )}
                          </>
                        )}
                        {canDelete && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => onDelete?.(campaign.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between p-4 bg-[var(--glass-bg-primary)] backdrop-blur-[var(--glass-blur)] border border-[var(--glass-border-primary)] rounded-lg shadow-[var(--glass-shadow-inset)]">
          <span className="text-sm">
            {selectedIds.size} campaign{selectedIds.size !== 1 ? "s" : ""} selected
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedIds(new Set())}
            >
              Clear
            </Button>
            {canEdit && (
              <>
                <Button variant="outline" size="sm">
                  <Pause className="mr-2 h-4 w-4" />
                  Pause All
                </Button>
                <Button variant="outline" size="sm">
                  <Archive className="mr-2 h-4 w-4" />
                  Archive All
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
