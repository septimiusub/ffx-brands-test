export interface Notification {
  id: string;
  orgId: string;
  type: "campaign_approved" | "campaign_rejected" | "campaign_completed" | "budget_alert" | "general";
  title: string;
  message: string;
  read: boolean;
  campaignId?: string;
  timestamp: string;
}
