import { NextRequest, NextResponse } from "next/server";
import { getCheckoutSessionStatus } from "@/lib/saspay";

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("sessionId")?.trim();

  if (!sessionId) {
    return NextResponse.json(
      { error: "Paramètre sessionId requis." },
      { status: 400 }
    );
  }

  try {
    const statusData = await getCheckoutSessionStatus(sessionId);
    return NextResponse.json({ data: statusData });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Impossible de vérifier le statut du paiement.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
