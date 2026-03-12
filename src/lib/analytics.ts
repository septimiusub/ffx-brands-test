const STORAGE_KEY = "ffx_analytics_events";
const MAX_EVENTS = 100;

interface AnalyticsEvent {
  event: string;
  properties?: Record<string, unknown>;
  timestamp: string;
}

export function track(event: string, properties?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;

  const entry: AnalyticsEvent = {
    event,
    properties,
    timestamp: new Date().toISOString(),
  };

  console.log("[Analytics]", event, properties || "");

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const events: AnalyticsEvent[] = stored ? JSON.parse(stored) : [];
    events.push(entry);
    if (events.length > MAX_EVENTS) {
      events.splice(0, events.length - MAX_EVENTS);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // Silent fail for analytics
  }
}

export function page(name: string, properties?: Record<string, unknown>): void {
  track("page_viewed", { page: name, ...properties });
}

export function getStoredEvents(): AnalyticsEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
