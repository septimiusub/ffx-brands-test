import type { Notification } from "@/types/notification";

const STORAGE_KEY = "ffx_notifications";

function generateId(): string {
  return `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function getAll(): Notification[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveAll(notifications: Notification[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
}

export function getNotifications(orgId: string): Notification[] {
  return getAll()
    .filter((n) => n.orgId === orgId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function getUnreadCount(orgId: string): number {
  return getAll().filter((n) => n.orgId === orgId && !n.read).length;
}

export function markAsRead(notificationId: string): void {
  const all = getAll();
  const index = all.findIndex((n) => n.id === notificationId);
  if (index !== -1) {
    all[index].read = true;
    saveAll(all);
  }
}

export function markAllAsRead(orgId: string): void {
  const all = getAll();
  all.forEach((n) => {
    if (n.orgId === orgId) n.read = true;
  });
  saveAll(all);
}

export function createNotification(
  data: Omit<Notification, "id" | "timestamp" | "read">
): Notification {
  const all = getAll();
  const notification: Notification = {
    ...data,
    id: generateId(),
    read: false,
    timestamp: new Date().toISOString(),
  };
  all.push(notification);
  // Keep max 50 per org
  const orgNotifs = all.filter((n) => n.orgId === data.orgId);
  if (orgNotifs.length > 50) {
    const oldestToRemove = orgNotifs
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
      .slice(0, orgNotifs.length - 50)
      .map((n) => n.id);
    const filtered = all.filter((n) => !oldestToRemove.includes(n.id));
    saveAll(filtered);
  } else {
    saveAll(all);
  }
  return notification;
}
