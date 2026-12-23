import { NextRequest, NextResponse } from "next/server";
import { getCheckoutSessionStatus, verifyPayment } from "@/lib/saspay";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("sessionId")?.trim() ?? "";
  const paymentId = request.nextUrl.searchParams.get("paymentId")?.trim() ?? "";
  const id = sessionId || paymentId;
  if (!/^[A-Za-z0-9_.-]{1,128}$/.test(id) || Boolean(sessionId && paymentId)) {
    return NextResponse.json({ error: "Identifiant de paiement invalide." }, { status: 400 });
  }

  try {
    const result: unknown = sessionId ? await getCheckoutSessionStatus(sessionId) : await verifyPayment(paymentId);
    if (!result || typeof result !== "object" || Array.isArray(result)) {
      throw new Error("Invalid SasPay payment response");
    }
    const data = result as Record<string, unknown>;
    if (data.id !== id || typeof data.status !== "string" || data.status.length > 40) {
      throw new Error("Invalid SasPay payment response");
    }
    const providerStatus = String(data.transaction_status ?? data.status).toUpperCase();
    const status = ["PAID", "SUCCESS", "SUCCEEDED"].includes(providerStatus)
      ? "SUCCESS"
      : ["FAILED", "FAILURE", "CANCELLED", "EXPIRED"].includes(providerStatus)
        ? ["FAILURE", "EXPIRED"].includes(providerStatus) ? "FAILED" : providerStatus
        : sessionId ? "PENDING" : String(data.status).toUpperCase();
    return NextResponse.json(
      { data: { id: data.id, status } },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[donations] Payment verification failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return NextResponse.json(
      { error: "Le statut du paiement est momentanément indisponible." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
