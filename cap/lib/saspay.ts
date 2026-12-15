import crypto from "crypto";

export interface SasPayCheckoutInput {
  amount: number;
  currency?: string;
  description: string;
  customerName?: string;
  customerEmail?: string;
  returnUrl: string;
}

export interface SasPayCheckoutSession {
  id: string;
  slug?: string;
  checkout_url: string;
  amount: string;
  currency: string;
  status: string;
  return_url?: string;
}

export interface SasPayConfig {
  secretKey: string;
  webhookSecret: string;
  apiUrl: string;
}

const DEFAULT_SANDBOX_URL = "https://sandbox-api.saspay.me/api/v1";
const DEFAULT_LIVE_URL = "https://api.saspay.me/api/v1";
const WEBHOOK_TOLERANCE_SECONDS = 300; // 5 minutes per SasPay docs

/**
 * Resolves SasPay environment configuration from server environment variables.
 */
export function getSasPayConfig(): SasPayConfig {
  const secretKey = process.env.SASPAY_SECRET_KEY?.trim() ?? "";
  const webhookSecret = process.env.SASPAY_WEBHOOK_SECRET?.trim() ?? "";
  const configuredUrl = process.env.SASPAY_API_URL?.trim();

  const fallbackUrl = secretKey.startsWith("sk_live_")
    ? DEFAULT_LIVE_URL
    : DEFAULT_SANDBOX_URL;

  return {
    secretKey,
    webhookSecret,
    apiUrl: (configuredUrl || fallbackUrl).replace(/\/+$/, ""),
  };
}

/**
 * Creates a hosted SasPay checkout session (POST /checkout-sessions/).
 */
export async function createCheckoutSession(
  input: SasPayCheckoutInput
): Promise<SasPayCheckoutSession> {
  const { secretKey, apiUrl } = getSasPayConfig();

  if (!secretKey) {
    throw new Error("SASPAY_SECRET_KEY is not configured.");
  }

  const payload: Record<string, string> = {
    amount: input.amount.toFixed(2),
    currency: input.currency ?? "XOF",
    description: input.description,
    return_url: input.returnUrl,
  };

  if (input.customerEmail?.trim()) {
    payload.customer_email = input.customerEmail.trim();
  }
  if (input.customerName?.trim()) {
    payload.customer_name = input.customerName.trim();
  }

  const response = await fetch(`${apiUrl}/checkout-sessions/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.data?.checkout_url) {
    const detail =
      body?.message || body?.detail || `SasPay API error (${response.status})`;
    throw new Error(detail);
  }

  return body.data as SasPayCheckoutSession;
}

/**
 * Retrieves the current status of a SasPay checkout session.
 */
export async function getCheckoutSessionStatus(sessionId: string) {
  const { secretKey, apiUrl } = getSasPayConfig();

  if (!secretKey) {
    throw new Error("SASPAY_SECRET_KEY is not configured.");
  }

  const response = await fetch(
    `${apiUrl}/checkout-sessions/${encodeURIComponent(sessionId)}/status/`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
      cache: "no-store",
    }
  );

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const detail =
      body?.message || body?.detail || `SasPay status error (${response.status})`;
    throw new Error(detail);
  }

  return body?.data ?? body;
}

/**
 * Verifies an incoming SasPay webhook signature (X-Webhook-Signature & X-Webhook-Timestamp).
 * Signed string format: `${timestamp}.${rawBody}`, HMAC-SHA256 lowercase hex.
 */
export function verifySasPayWebhookSignature(params: {
  rawBody: string;
  signatureHeader: string | null;
  timestampHeader: string | null;
  webhookSecret: string;
}): { valid: boolean; reason?: string } {
  const { rawBody, signatureHeader, timestampHeader, webhookSecret } = params;

  if (!webhookSecret) {
    return { valid: false, reason: "Missing webhook secret" };
  }
  if (!signatureHeader || !timestampHeader) {
    return { valid: false, reason: "Missing webhook headers" };
  }

  const eventTime = Number(timestampHeader);
  const currentTime = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(eventTime) || Math.abs(currentTime - eventTime) > WEBHOOK_TOLERANCE_SECONDS) {
    return { valid: false, reason: "Timestamp outside tolerance window" };
  }

  const signedPayload = `${timestampHeader}.${rawBody}`;
  const computedHex = crypto
    .createHmac("sha256", webhookSecret)
    .update(signedPayload)
    .digest("hex");

  const normalizedSig = signatureHeader.trim().toLowerCase();
  if (!/^[0-9a-f]+$/.test(normalizedSig)) {
    return { valid: false, reason: "Malformed signature header" };
  }

  const sigBuffer = Buffer.from(normalizedSig, "hex");
  const computedBuffer = Buffer.from(computedHex, "hex");

  if (
    sigBuffer.length !== computedBuffer.length ||
    !crypto.timingSafeEqual(sigBuffer, computedBuffer)
  ) {
    return { valid: false, reason: "Invalid webhook signature" };
  }

  return { valid: true };
}
