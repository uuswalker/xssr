// Cloudflare Pages Function: POST /api/meta-capi
// 100% Free Server-Side Meta Conversions API (CAPI) with SHA-256 PII Hashing & event_id Deduplication.
// Requires Cloudflare Pages Secret: META_CAPI_ACCESS_TOKEN (optional: META_PIXEL_ID, META_TEST_EVENT_CODE).

const DEFAULT_PIXEL_ID = "1440911638104275";
const ALLOWED_EVENTS = new Set(["PageView", "Contact", "Lead", "ViewContent", "InitiateCheckout"]);

async function sha256Hex(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) return undefined;
  const data = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function normalizePhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  return digits;
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "https://xlhomesolo.com",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  };

  try {
    const accessToken = env?.META_CAPI_ACCESS_TOKEN;
    if (!accessToken) {
      return new Response(
        JSON.stringify({ ok: true, configured: false, message: "META_CAPI_ACCESS_TOKEN not configured yet" }),
        { status: 200, headers }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || !ALLOWED_EVENTS.has(body.event_name)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid event" }), { status: 400, headers });
    }

    // Hanya terima event dari halaman produksi (bukan localhost / preview *.pages.dev).
    let sourceHost = "";
    try {
      sourceHost = new URL(String(body.event_source_url || "")).hostname;
    } catch {
      sourceHost = "";
    }
    if (!/^(www\.)?xlhomesolo\.com$/.test(sourceHost)) {
      return new Response(JSON.stringify({ ok: true, skipped: "non-production host" }), { status: 200, headers });
    }

    const pixelId = env?.META_PIXEL_ID || DEFAULT_PIXEL_ID;
    const clientIp =
      request.headers.get("CF-Connecting-IP") ||
      request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
      undefined;
    const userAgent = request.headers.get("User-Agent") || undefined;

    const userData = {
      client_ip_address: clientIp,
      client_user_agent: userAgent,
    };

    if (body.fbp) userData.fbp = String(body.fbp);
    if (body.fbc) userData.fbc = String(body.fbc);
    if (typeof body.external_id === "string" && /^[a-z0-9-]{8,64}$/.test(body.external_id)) {
      userData.external_id = [await sha256Hex(body.external_id)];
    }

    const phoneNorm = normalizePhone(body.phone);
    if (phoneNorm) userData.ph = [await sha256Hex(phoneNorm)];
    if (body.first_name) userData.fn = [await sha256Hex(body.first_name)];
    if (body.city) userData.ct = [await sha256Hex(body.city)];
    userData.country = [await sha256Hex("id")];

    const eventPayload = {
      event_name: body.event_name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: String(body.event_id || crypto.randomUUID()),
      action_source: "website",
      event_source_url: String(body.event_source_url || "https://xlhomesolo.com/"),
      user_data: userData,
    };

    if (body.custom_data && typeof body.custom_data === "object") {
      eventPayload.custom_data = body.custom_data;
    }

    const graphPayload = { data: [eventPayload] };
    if (env?.META_TEST_EVENT_CODE) {
      graphPayload.test_event_code = env.META_TEST_EVENT_CODE;
    }

    const metaRes = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(graphPayload),
      }
    );

    const metaJson = await metaRes.json().catch(() => ({}));
    return new Response(
      JSON.stringify({
        ok: metaRes.ok,
        configured: true,
        events_received: metaJson.events_received ?? 0,
        fbtrace_id: metaJson.fbtrace_id ?? null,
      }),
      { status: metaRes.ok ? 200 : 502, headers }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500, headers }
    );
  }
}
