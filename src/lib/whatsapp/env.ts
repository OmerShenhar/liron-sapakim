import { required } from "@/lib/env";

/**
 * WhatsApp Cloud API credentials. Server-side only.
 *
 * These are deliberately not `NEXT_PUBLIC_` prefixed: Next.js only inlines
 * `NEXT_PUBLIC_*` into the browser bundle, so these names are never shipped to
 * the client and read as `undefined` there. The access token in particular
 * grants send-message rights on the business account and must stay on the
 * server — import this module only from Route Handlers or Server Actions.
 *
 * The guard below turns an accidental Client Component import into a loud
 * failure instead of a confusing "missing env var" error in the browser.
 *
 * No API calls live here yet; this is credential access only.
 */
function serverOnly(name: string): void {
  if (typeof window !== "undefined") {
    throw new Error(
      `${name} is a server-only secret and cannot be read in the browser.`,
    );
  }
}

export function getWhatsAppAccessToken(): string {
  serverOnly("WHATSAPP_ACCESS_TOKEN");
  return required("WHATSAPP_ACCESS_TOKEN", process.env.WHATSAPP_ACCESS_TOKEN);
}

export function getWhatsAppPhoneNumberId(): string {
  serverOnly("WHATSAPP_PHONE_NUMBER_ID");
  return required(
    "WHATSAPP_PHONE_NUMBER_ID",
    process.env.WHATSAPP_PHONE_NUMBER_ID,
  );
}

export function getWhatsAppBusinessAccountId(): string {
  serverOnly("WHATSAPP_BUSINESS_ACCOUNT_ID");
  return required(
    "WHATSAPP_BUSINESS_ACCOUNT_ID",
    process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
  );
}

/**
 * Shared secret for Meta's webhook subscription handshake. You invent this
 * value and paste the same string into the Meta dashboard; it is unrelated to
 * the access token above.
 */
export function getWhatsAppWebhookVerifyToken(): string {
  serverOnly("WHATSAPP_WEBHOOK_VERIFY_TOKEN");
  return required(
    "WHATSAPP_WEBHOOK_VERIFY_TOKEN",
    process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN,
  );
}
