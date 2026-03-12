// Promote Repository - CRUD for Campaigns and Ads
import type {
  Campaign,
  Ad,
  AdChannel,
  CampaignStatus,
  Activity,
  HubMetrics,
  ChannelMetrics,
  CampaignMetrics,
  AdMetrics,
  Creative,
} from "@/types/promote";
import { campaignSeedData, activitySeedData } from "./promote-seed";
import { createNotification } from "@/data/notification-repository";
import { recordChange, recordCampaignDiff } from "@/data/changelog-repository";
import type { Notification } from "@/types/notification";

const STORAGE_KEYS = {
  CAMPAIGNS: "ffx_campaigns",
  ACTIVITIES: "ffx_activities",
  INITIALIZED: "ffx_promote_initialized",
};

// ============ INITIALIZATION ============
export function initializePromoteData(): void {
  if (typeof window === "undefined") return;

  const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  if (initialized) return;

  localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaignSeedData));
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activitySeedData));
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
}

export function resetPromoteData(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
  initializePromoteData();
}

// ============ GENERIC HELPERS ============
function getFromStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ============ CAMPAIGNS ============
export function getCampaigns(): Campaign[] {
  return getFromStorage<Campaign>(STORAGE_KEYS.CAMPAIGNS);
}

export function getCampaignsByOrg(orgId: string): Campaign[] {
  return getCampaigns().filter((c) => c.orgId === orgId);
}

export function getCampaignsByChannel(orgId: string, channel: AdChannel): Campaign[] {
  return getCampaigns().filter((c) => c.orgId === orgId && c.channel === channel);
}

export function getCampaignById(id: string): Campaign | undefined {
  return getCampaigns().find((c) => c.id === id);
}

export function createCampaign(
  data: Omit<Campaign, "id" | "createdAt" | "updatedAt" | "metrics" | "ads">
): Campaign {
  const campaigns = getCampaigns();
  const now = new Date().toISOString();
  const campaign: Campaign = {
    ...data,
    id: generateId("cmp"),
    ads: [],
    metrics: createEmptyMetrics(),
    createdAt: now,
    updatedAt: now,
  };
  campaigns.push(campaign);
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);

  // Add activity
  addActivity({
    orgId: data.orgId,
    type: "campaign_created",
    campaignId: campaign.id,
    campaignName: campaign.name,
  });

  // Record changelog
  recordChange(campaign.id, "created", [
    { field: "name", oldValue: undefined, newValue: campaign.name },
    { field: "status", oldValue: undefined, newValue: campaign.status },
  ]);

  return campaign;
}

export function updateCampaign(
  id: string,
  updates: Partial<Omit<Campaign, "id" | "orgId" | "channel" | "createdAt">>
): Campaign | undefined {
  const campaigns = getCampaigns();
  const index = campaigns.findIndex((c) => c.id === id);
  if (index === -1) return undefined;

  const oldCampaign = { ...campaigns[index] };
  const prevStatus = campaigns[index].status;
  campaigns[index] = {
    ...campaigns[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);

  // Track status changes
  const newStatus = campaigns[index].status;
  if (prevStatus !== newStatus) {
    if (newStatus === "active") {
      addActivity({
        orgId: campaigns[index].orgId,
        type: "campaign_activated",
        campaignId: id,
        campaignName: campaigns[index].name,
      });
    } else if (newStatus === "paused") {
      addActivity({
        orgId: campaigns[index].orgId,
        type: "campaign_paused",
        campaignId: id,
        campaignName: campaigns[index].name,
      });
    }
  }

  // Create notifications for status changes
  if (prevStatus !== newStatus && newStatus) {
    const notifMap: Record<string, { title: string; message: string; type: string }> = {
      active: { title: "Campaign Approved", message: `"${campaigns[index].name}" is now active and delivering ads.`, type: "campaign_approved" },
      rejected: { title: "Campaign Rejected", message: `"${campaigns[index].name}" was rejected. Please review and resubmit.`, type: "campaign_rejected" },
      completed: { title: "Campaign Completed", message: `"${campaigns[index].name}" has finished its run.`, type: "campaign_completed" },
    };
    const notif = notifMap[newStatus];
    if (notif) {
      createNotification({
        orgId: campaigns[index].orgId,
        type: notif.type as Notification["type"],
        title: notif.title,
        message: notif.message,
        campaignId: id,
      });
    }
  }

  recordCampaignDiff(id, oldCampaign, campaigns[index]);

  return campaigns[index];
}

export function deleteCampaign(id: string): boolean {
  const campaigns = getCampaigns();
  const index = campaigns.findIndex((c) => c.id === id);
  if (index === -1) return false;
  campaigns.splice(index, 1);
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);
  return true;
}

export function duplicateCampaign(id: string): Campaign | undefined {
  const original = getCampaignById(id);
  if (!original) return undefined;

  const { id: _, createdAt, updatedAt, metrics, ads, ...data } = original;
  return createCampaign({
    ...data,
    name: `${original.name} (Copy)`,
    status: "draft",
  });
}

// ============ ADS ============
export function addAdToCampaign(
  campaignId: string,
  adData: Omit<Ad, "id" | "campaignId" | "metrics">
): Ad | undefined {
  const campaigns = getCampaigns();
  const index = campaigns.findIndex((c) => c.id === campaignId);
  if (index === -1) return undefined;

  const ad: Ad = {
    ...adData,
    id: generateId("ad"),
    campaignId,
    metrics: createEmptyAdMetrics(),
  };

  campaigns[index].ads.push(ad);
  campaigns[index].updatedAt = new Date().toISOString();
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);

  addActivity({
    orgId: campaigns[index].orgId,
    type: "ad_created",
    campaignId,
    campaignName: campaigns[index].name,
    adId: ad.id,
    adName: ad.name,
  });

  return ad;
}

export function updateAd(
  campaignId: string,
  adId: string,
  updates: Partial<Omit<Ad, "id" | "campaignId">>
): Ad | undefined {
  const campaigns = getCampaigns();
  const campaignIndex = campaigns.findIndex((c) => c.id === campaignId);
  if (campaignIndex === -1) return undefined;

  const adIndex = campaigns[campaignIndex].ads.findIndex((a) => a.id === adId);
  if (adIndex === -1) return undefined;

  const prevStatus = campaigns[campaignIndex].ads[adIndex].status;
  campaigns[campaignIndex].ads[adIndex] = {
    ...campaigns[campaignIndex].ads[adIndex],
    ...updates,
  };
  campaigns[campaignIndex].updatedAt = new Date().toISOString();
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);

  // Track status changes
  const newStatus = campaigns[campaignIndex].ads[adIndex].status;
  if (prevStatus !== newStatus && newStatus === "paused") {
    addActivity({
      orgId: campaigns[campaignIndex].orgId,
      type: "ad_paused",
      campaignId,
      campaignName: campaigns[campaignIndex].name,
      adId,
      adName: campaigns[campaignIndex].ads[adIndex].name,
    });
  }

  return campaigns[campaignIndex].ads[adIndex];
}

export function removeAdFromCampaign(campaignId: string, adId: string): boolean {
  const campaigns = getCampaigns();
  const campaignIndex = campaigns.findIndex((c) => c.id === campaignId);
  if (campaignIndex === -1) return false;

  const adIndex = campaigns[campaignIndex].ads.findIndex((a) => a.id === adId);
  if (adIndex === -1) return false;

  campaigns[campaignIndex].ads.splice(adIndex, 1);
  campaigns[campaignIndex].updatedAt = new Date().toISOString();
  saveToStorage(STORAGE_KEYS.CAMPAIGNS, campaigns);
  return true;
}

// ============ ACTIVITIES ============
export function getActivities(): Activity[] {
  return getFromStorage<Activity>(STORAGE_KEYS.ACTIVITIES);
}

export function getActivitiesByOrg(orgId: string, limit?: number): Activity[] {
  const activities = getActivities()
    .filter((a) => a.orgId === orgId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  return limit ? activities.slice(0, limit) : activities;
}

function addActivity(data: Omit<Activity, "id" | "timestamp">): void {
  const activities = getActivities();
  activities.push({
    ...data,
    id: generateId("act"),
    timestamp: new Date().toISOString(),
  });
  saveToStorage(STORAGE_KEYS.ACTIVITIES, activities);
}

// ============ METRICS ============
function createEmptyMetrics(): CampaignMetrics {
  return {
    impressions: 0,
    taps: 0,
    conversions: 0,
    spend: 0,
    byDay: [],
  };
}

function createEmptyAdMetrics(): AdMetrics {
  return {
    impressions: 0,
    taps: 0,
    conversions: 0,
    spend: 0,
  };
}

export function getHubMetrics(orgId: string): HubMetrics {
  const campaigns = getCampaignsByOrg(orgId);

  const totalSpend = campaigns.reduce((sum, c) => sum + c.metrics.spend, 0);
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.metrics.impressions, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.metrics.conversions, 0);

  const byChannel: ChannelMetrics[] = (["recipe_ads", "ingredient_ads", "media_ads"] as AdChannel[]).map(
    (channel) => {
      const channelCampaigns = campaigns.filter((c) => c.channel === channel);
      return {
        channel,
        activeCampaigns: channelCampaigns.filter((c) => c.status === "active").length,
        totalSpend: channelCampaigns.reduce((sum, c) => sum + c.metrics.spend, 0),
        impressions: channelCampaigns.reduce((sum, c) => sum + c.metrics.impressions, 0),
        taps: channelCampaigns.reduce((sum, c) => sum + c.metrics.taps, 0),
        conversions: channelCampaigns.reduce((sum, c) => sum + c.metrics.conversions, 0),
      };
    }
  );

  return {
    totalSpend,
    totalImpressions,
    totalConversions,
    spendTrend: 12, // Mock trend data
    impressionsTrend: 8,
    conversionsTrend: 15,
    byChannel,
  };
}

export function getChannelStats(orgId: string, channel: AdChannel) {
  const campaigns = getCampaignsByChannel(orgId, channel);

  return {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter((c) => c.status === "active").length,
    pausedCampaigns: campaigns.filter((c) => c.status === "paused").length,
    draftCampaigns: campaigns.filter((c) => c.status === "draft").length,
    totalSpend: campaigns.reduce((sum, c) => sum + c.metrics.spend, 0),
    impressions: campaigns.reduce((sum, c) => sum + c.metrics.impressions, 0),
    taps: campaigns.reduce((sum, c) => sum + c.metrics.taps, 0),
    conversions: campaigns.reduce((sum, c) => sum + c.metrics.conversions, 0),
  };
}

// ============ CHART DATA ============
export function getPerformanceChartData(
  orgId: string,
  days: number = 30
): { date: string; impressions: number; taps: number; spend: number }[] {
  const campaigns = getCampaignsByOrg(orgId);
  const dataMap = new Map<string, { impressions: number; taps: number; spend: number }>();

  // Aggregate all daily metrics
  campaigns.forEach((campaign) => {
    campaign.metrics.byDay.forEach((day) => {
      const existing = dataMap.get(day.date) || { impressions: 0, taps: 0, spend: 0 };
      dataMap.set(day.date, {
        impressions: existing.impressions + day.impressions,
        taps: existing.taps + day.taps,
        spend: existing.spend + day.spend,
      });
    });
  });

  // Convert to sorted array
  return Array.from(dataMap.entries())
    .map(([date, data]) => ({ date, ...data }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-days);
}
