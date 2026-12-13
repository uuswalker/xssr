"use client";

const META_PIXEL_ID = "1440911638104275";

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

const VISITOR_COOKIE = "xl_vid";
const VISITOR_ID_PATTERN = /^[a-z0-9-]{8,64}$/;

/**
 * Anonymous first-party visitor ID (no personal data). Sent to Meta as `external_id`
 * on every Pixel + CAPI event so events can be matched even before a visitor fills a form.
 * The same cookie is created by the inline Pixel snippet in app/layout.tsx.
 */
function getVisitorId(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const existing = readCookie(VISITOR_COOKIE);
  if (existing && VISITOR_ID_PATTERN.test(existing)) return existing;
  try {
    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    document.cookie = `${VISITOR_COOKIE}=${id}; Max-Age=63072000; Path=/; SameSite=Lax; Secure`;
    return id;
  } catch {
    return undefined;
  }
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
  // Hanya domain produksi: cegah event uji dari localhost / preview pages.dev mengotori Pixel.
  if (!/^(www\.)?xlhomesolo\.com$/.test(window.location.hostname)) return;
  const eventId = generateEventId(eventName);
  const visitorId = getVisitorId();

  // 1. Browser Pixel with Manual Advanced Matching + eventID for deduplication
  try {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === "function") {
      if (userData && (userData.phone || userData.first_name || userData.city)) {
        const advMatch: Record<string, string> = { country: "id" };
        if (visitorId) advMatch.external_id = visitorId;
        if (userData.phone) {
          const digits = userData.phone.replace(/\D/g, "").replace(/^0/, "62");
          if (digits) advMatch.ph = digits;
        }
        if (userData.first_name) {
          const fn = userData.first_name.trim().toLowerCase();
          if (fn) advMatch.fn = fn;
        }
        if (userData.city) {
          const ct = userData.city.trim().toLowerCase();
          if (ct) advMatch.ct = ct;
        }
        fbq("init", META_PIXEL_ID, advMatch);
      }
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
      external_id: visitorId,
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
