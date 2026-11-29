"use client";

export interface MetaCapiUserData {
  phone?: string;
  first_name?: string;
  city?: string;
}

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function generateEventId(eventName: string): string {
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `xl_${eventName.toLowerCase()}_${rand}`;
}

/**
 * Fires BOTH Browser Meta Pixel (fbq) AND Server-Side Cloudflare Pages Function (/api/meta-capi)
 * with the exact same `event_id` for 100% Meta deduplication (zero double counting).
 */
export function trackMetaEvent(
  eventName: "PageView" | "Contact" | "Lead" | "ViewContent",
  customData?: Record<string, unknown>,
  userData?: MetaCapiUserData
): void {
  if (typeof window === "undefined") return;
  const eventId = generateEventId(eventName);

  // 1. Browser Pixel with eventID for deduplication
  try {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === "function") {
      fbq("track", eventName, customData || {}, { eventID: eventId });
    }
  } catch {
    // ignore adblocker / browser errors
  }

  // 2. Server-Side CAPI via Cloudflare Pages Function (/api/meta-capi)
  try {
    const payload = JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      fbp: readCookie("_fbp"),
      fbc: readCookie("_fbc"),
      custom_data: customData || undefined,
      phone: userData?.phone || undefined,
      first_name: userData?.first_name || undefined,
      city: userData?.city || undefined,
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/meta-capi", blob);
    } else {
      fetch("/api/meta-capi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // non-blocking
  }
}
