import { NextRequest, NextResponse } from "next/server";
import { verifySasPayWebhookSignature } from "@/lib/saspay";

interface SasPayWebhookEvent {
  event?: string;
  type?: string;
  data?: {
    id?: string;
    reference?: string;
    amount?: string;
    currency?: string;
    status?: string;
    customer_email?: string;
    customer_name?: string;
  };
}

const MAX_WEBHOOK_BYTES = 64 * 1024;

/** Allows SasPay's dashboard to check that the configured endpoint is reachable. */
export async function GET() {
  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * SasPay Webhook Endpoint
 * Configure this URL in SasPay Dashboard > Developer > Webhooks:
 *   https://votre-domaine.com/api/webhooks/saspay
 */
export async function POST(request: NextRequest) {
  const webhookSecret = process.env.SASPAY_WEBHOOK_SECRET?.trim() ?? "";

  if (!webhookSecret) {
    console.error("[SasPay Webhook] SASPAY_WEBHOOK_SECRET is not configured.");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_WEBHOOK_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  // Read raw request body before any JSON parsing (required for HMAC verification).
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_WEBHOOK_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }
  const signatureHeader = request.headers.get("x-webhook-signature");
  const timestampHeader = request.headers.get("x-webhook-timestamp");

  const verification = verifySasPayWebhookSignature({
    rawBody,
    signatureHeader,
    timestampHeader,
    webhookSecret,
  });

  if (!verification.valid) {
    console.warn("[SasPay Webhook] Rejected:", verification.reason);
    return NextResponse.json(
      { error: verification.reason ?? "Invalid signature" },
      { status: 401 }
    );
  }

  let event: SasPayWebhookEvent;
  try {
    event = JSON.parse(rawBody) as SasPayWebhookEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (!event || typeof event !== "object" || Array.isArray(event)) {
    return NextResponse.json({ error: "Invalid event payload" }, { status: 400 });
  }

  const eventTypeValue = event.event ?? event.type;
  const eventType = typeof eventTypeValue === "string" && eventTypeValue.length <= 80
    ? eventTypeValue
    : "unknown";

  console.info("[SasPay] Signed webhook received", { eventType });

  return NextResponse.json({ received: true });
}
