import type { ChangelogEntry, FieldChange } from "@/types/changelog";
import type { Campaign } from "@/types/promote";

const STORAGE_KEY = "ffx_changelog";

function generateId(): string {
  return `cl_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function getAll(): ChangelogEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveAll(entries: ChangelogEntry[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getChangelogForCampaign(campaignId: string): ChangelogEntry[] {
  return getAll()
    .filter((e) => e.campaignId === campaignId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function recordChange(
  campaignId: string,
  action: ChangelogEntry["action"],
  changes: FieldChange[],
  userName?: string
): ChangelogEntry {
  const all = getAll();
  const entry: ChangelogEntry = {
    id: generateId(),
    campaignId,
    userName: userName || "System",
    action,
    changes,
    timestamp: new Date().toISOString(),
  };
  all.push(entry);
  saveAll(all);
  return entry;
}

export function recordCampaignDiff(
  campaignId: string,
  oldCampaign: Partial<Campaign>,
  newCampaign: Partial<Campaign>,
  userName?: string
): ChangelogEntry | null {
  const fieldsToTrack = [
    "name",
    "status",
    "dailyBudget",
    "totalBudget",
    "currency",
    "startDate",
    "endDate",
    "maxBid",
  ] as const;

  const changes: FieldChange[] = [];

  for (const field of fieldsToTrack) {
    const oldVal = oldCampaign[field as keyof Campaign];
    const newVal = newCampaign[field as keyof Campaign];
    if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
      changes.push({ field, oldValue: oldVal, newValue: newVal });
    }
  }

  // Check countries
  if (JSON.stringify(oldCampaign.countries) !== JSON.stringify(newCampaign.countries)) {
    changes.push({
      field: "countries",
      oldValue: oldCampaign.countries,
      newValue: newCampaign.countries,
    });
  }

  if (changes.length === 0) return null;

  const action = changes.some((c) => c.field === "status") ? "status_changed" : "updated";
  return recordChange(campaignId, action, changes, userName);
}
