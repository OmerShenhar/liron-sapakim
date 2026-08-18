import { createHash, timingSafeEqual } from "node:crypto";

import type { NextRequest } from "next/server";

import { getWhatsAppWebhookVerifyToken } from "@/lib/whatsapp/env";

/**
 * WhatsApp Cloud API webhook.
 *
 * GET  — Meta's subscription handshake, run once when you save the callback URL.
 * POST — inbound events. For now this only logs metadata; no OpenAI, no
 *        Supabase, no outbound replies.
 *
 * Route Handlers run server-side only, so the credentials read here never reach
 * the browser. Nothing in this file touches WHATSAPP_ACCESS_TOKEN.
 *
 * NOT IMPLEMENTED YET: payload authenticity. Meta signs every POST with an
 * `X-Hub-Signature-256` HMAC of the raw body, keyed by the Meta app secret.
 * Until that is verified, this endpoint will accept a forged POST from anyone
 * who knows the URL. Add the check before acting on event contents.
 */

// node:crypto below needs the Node.js runtime rather than Edge.
export const runtime = "nodejs";

const LOG_PREFIX = "[whatsapp:webhook]";

/**
 * Constant-time string comparison. Both sides are hashed first so the buffers
 * are always the same length — `timingSafeEqual` throws on length mismatch, and
 * comparing raw strings would leak the expected token's length.
 */
function secretEquals(received: string, expected: string): boolean {
  const a = createHash("sha256").update(received).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

function forbidden(): Response {
  return new Response("Forbidden", { status: 403 });
}

export async function GET(request: NextRequest): Promise<Response> {
  const params = request.nextUrl.searchParams;
  const mode = params.get("hub.mode");
  const token = params.get("hub.verify_token");
  const challenge = params.get("hub.challenge");

  let expected: string;
  try {
    expected = getWhatsAppWebhookVerifyToken();
  } catch {
    // Deliberately not logging the thrown error, only the fact of it.
    console.error(
      `${LOG_PREFIX} WHATSAPP_WEBHOOK_VERIFY_TOKEN is not set; rejecting verification`,
    );
    return forbidden();
  }

  if (
    mode !== "subscribe" ||
    token === null ||
    challenge === null ||
    !secretEquals(token, expected)
  ) {
    console.warn(`${LOG_PREFIX} verification failed`, {
      mode,
      hasToken: token !== null,
      hasChallenge: challenge !== null,
    });
    return forbidden();
  }

  console.log(`${LOG_PREFIX} verification succeeded`);

  // Meta requires the challenge echoed back verbatim as plain text.
  return new Response(challenge, {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

/** Phone numbers are personal data — keep enough to correlate, not to identify. */
function maskPhone(value: unknown): string | undefined {
  const phone = asString(value);
  if (phone === undefined) return undefined;
  return phone.length <= 4 ? "****" : `****${phone.slice(-4)}`;
}

interface ChangeSummary {
  field: string | undefined;
  phoneNumberId: string | undefined;
  messages: {
    id: string | undefined;
    type: string | undefined;
    timestamp: string | undefined;
    from: string | undefined;
  }[];
  statuses: { id: string | undefined; status: string | undefined }[];
}

/**
 * Pull the debugging-relevant fields out of an untrusted payload.
 *
 * Every field is treated as possibly missing or the wrong type — Meta's shape
 * varies by event, and nothing here should throw on a surprise. Message bodies
 * are intentionally never extracted, so they cannot end up in logs.
 */
function summarize(payload: unknown): ChangeSummary[] {
  if (!isRecord(payload)) return [];

  return asArray(payload.entry).flatMap((entry) => {
    if (!isRecord(entry)) return [];

    return asArray(entry.changes).flatMap((change): ChangeSummary[] => {
      if (!isRecord(change)) return [];
      const value = isRecord(change.value) ? change.value : {};
      const metadata = isRecord(value.metadata) ? value.metadata : {};

      return [
        {
          field: asString(change.field),
          phoneNumberId: asString(metadata.phone_number_id),
          messages: asArray(value.messages).map((message) => {
            const record = isRecord(message) ? message : {};
            return {
              id: asString(record.id),
              type: asString(record.type),
              timestamp: asString(record.timestamp),
              from: maskPhone(record.from),
            };
          }),
          statuses: asArray(value.statuses).map((status) => {
            const record = isRecord(status) ? status : {};
            return {
              id: asString(record.id),
              status: asString(record.status),
            };
          }),
        },
      ];
    });
  });
}

export async function POST(request: NextRequest): Promise<Response> {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    // Meta retries on any non-2xx, so a malformed body still gets a 200 —
    // retrying it would not produce a different result.
    console.warn(`${LOG_PREFIX} ignoring request with unparseable JSON body`);
    return new Response(null, { status: 200 });
  }

  const object = isRecord(payload) ? asString(payload.object) : undefined;
  const summaries = summarize(payload);

  if (summaries.length === 0) {
    console.log(`${LOG_PREFIX} event received`, { object, changes: 0 });
  } else {
    for (const summary of summaries) {
      console.log(`${LOG_PREFIX} event received`, { object, ...summary });
    }
  }

  // Acknowledge immediately. Real handling moves to background work later so
  // this stays fast — Meta disables webhooks that are slow or keep failing.
  return new Response(null, { status: 200 });
}
