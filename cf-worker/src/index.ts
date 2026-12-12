export interface Env {
  DB: D1Database;
  ALLOWED_ORIGIN: string;
  TURNSTILE_SECRET_KEY?: string;
  NOTIFY_WEBHOOK_URL?: string;
}

interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
}

function corsHeaders(origin: string, allowed: string): HeadersInit {
  const allowOrigin = allowed === "*" ? "*" : allowed.split(",").map((s) => s.trim()).includes(origin) ? origin : allowed;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

function jsonResponse(data: unknown, status: number, headers: HeadersInit): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

async function verifyTurnstile(secret: string | undefined, token: string | undefined, ip: string | null): Promise<boolean> {
  if (!secret) return true; // Allows local dev before secret is set
  if (!token) return false;

  const formData = new FormData();
  formData.append("secret", secret);
  formData.append("response", token);
  if (ip) formData.append("remoteip", ip);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: formData,
  });
  const outcome = (await res.json()) as TurnstileResponse;
  return Boolean(outcome.success);
}

async function sendVolunteerNotice(webhookUrl: string | undefined, payload: Record<string, unknown>) {
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error(JSON.stringify({ event: "webhook_notify_error", error: String(err) }));
  }
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env.ALLOWED_ORIGIN || "*");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return jsonResponse({ ok: true, service: "nanyang-zen-api" }, 200, cors);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, cors);
    }

    const ip = request.headers.get("CF-Connecting-IP");
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: "Invalid JSON payload" }, 400, cors);
    }

    const turnstileOk = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      typeof body.turnstileToken === "string" ? body.turnstileToken : undefined,
      ip
    );
    if (!turnstileOk) {
      console.warn(JSON.stringify({ event: "turnstile_rejected", path: url.pathname }));
      return jsonResponse({ error: "Human verification failed" }, 403, cors);
    }

    if (url.pathname === "/api/visit") {
      const name = String(body.name || "").trim();
      const contact = String(body.contact || "").trim();
      const program = String(body.program || "").trim();
      const guests = Math.max(1, Math.min(50, Number(body.guests || 1)));
      const preferredDate = String(body.preferredDate || "").trim();
      const note = String(body.note || "").trim();
      const locale = body.locale === "en" ? "en" : "zh";

      if (!name || !contact || !program) {
        return jsonResponse({ error: "Missing required fields" }, 400, cors);
      }

      await env.DB.prepare(
        `INSERT INTO visit_bookings (locale, name, guests, program, preferred_date, contact, note)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(locale, name, guests, program, preferredDate, contact, note)
        .run();

      console.log(JSON.stringify({ event: "visit_booking_created", locale, program, guests }));
      ctx.waitUntil(
        sendVolunteerNotice(env.NOTIFY_WEBHOOK_URL, {
          type: "visit_booking",
          locale,
          name,
          guests,
          program,
          preferredDate,
          contact,
          note,
        })
      );

      return jsonResponse({ ok: true }, 201, cors);
    }

    if (url.pathname === "/api/affinity") {
      const itemId = String(body.itemId || "").trim();
      const itemName = String(body.itemName || "").trim();
      const pickupMethod = body.pickupMethod === "mail" ? "mail" : "onsite";
      const name = String(body.name || "").trim();
      const contact = String(body.contact || "").trim();
      const note = String(body.note || "").trim();
      const locale = body.locale === "en" ? "en" : "zh";

      if (!itemId || !itemName || !name || !contact) {
        return jsonResponse({ error: "Missing required fields" }, 400, cors);
      }

      await env.DB.prepare(
        `INSERT INTO affinity_requests (locale, item_id, item_name, pickup_method, name, contact, note)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(locale, itemId, itemName, pickupMethod, name, contact, note)
        .run();

      console.log(JSON.stringify({ event: "affinity_request_created", locale, itemId, pickupMethod }));
      ctx.waitUntil(
        sendVolunteerNotice(env.NOTIFY_WEBHOOK_URL, {
          type: "affinity_request",
          locale,
          itemId,
          itemName,
          pickupMethod,
          name,
          contact,
          note,
        })
      );

      return jsonResponse({ ok: true }, 201, cors);
    }

    return jsonResponse({ error: "Not found" }, 404, cors);
  },
};
