import { NextRequest, NextResponse } from "next/server";
import { getSasPayConfig, verifySasPayWebhookSignature } from "@/lib/saspay";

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

/**
 * SasPay Webhook Endpoint
 * Configure this URL in SasPay Dashboard > Developer > Webhooks:
 *   https://votre-domaine.com/api/webhooks/saspay
 */
export async function POST(request: NextRequest) {
  const { webhookSecret } = getSasPayConfig();

  if (!webhookSecret) {
    console.error("[SasPay Webhook] SASPAY_WEBHOOK_SECRET is not configured.");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  // Read raw request body before any JSON parsing (required for HMAC verification)
  const rawBody = await request.text();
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

  const eventType = event.event ?? event.type ?? "unknown";
  const tx = event.data;

  switch (eventType) {
    case "transaction.created":
      console.info("[SasPay] Transaction créée:", tx?.id, tx?.amount, tx?.currency);
      break;
    case "transaction.success":
      console.info(
        "[SasPay] Don confirmé:",
        tx?.id,
        tx?.amount,
        tx?.currency,
        tx?.customer_email ?? ""
      );
      break;
    case "transaction.failed":
      console.warn("[SasPay] Transaction échouée:", tx?.id);
      break;
    case "transaction.cancelled":
      console.info("[SasPay] Transaction annulée:", tx?.id);
      break;
    case "webhook.test":
      console.info("[SasPay] Événement webhook.test reçu avec succès.");
      break;
    default:
      console.info("[SasPay] Événement reçu:", eventType, tx?.id ?? "");
  }

  return NextResponse.json({ received: true, event: eventType });
}
