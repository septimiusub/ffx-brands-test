export interface FieldChange {
  field: string;
  oldValue: unknown;
  newValue: unknown;
}

export interface ChangelogEntry {
  id: string;
  campaignId: string;
  userId?: string;
  userName?: string;
  action: "created" | "updated" | "status_changed" | "ad_added" | "ad_removed" | "resubmitted";
  changes: FieldChange[];
  timestamp: string;
}
