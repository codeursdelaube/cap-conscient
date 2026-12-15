import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/saspay";

const MIN_DONATION_XOF = 100;
const MAX_DONATION_XOF = 10_000_000;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const amount = Number(body?.amount);
    const donorName =
      typeof body?.donorName === "string" ? body.donorName.trim() : "";
    const donorEmail =
      typeof body?.donorEmail === "string" ? body.donorEmail.trim() : "";

    if (
      !Number.isFinite(amount) ||
      amount < MIN_DONATION_XOF ||
      amount > MAX_DONATION_XOF
    ) {
      return NextResponse.json(
        {
          error: `Le montant doit être compris entre ${MIN_DONATION_XOF} et ${MAX_DONATION_XOF.toLocaleString("fr-FR")} FCFA.`,
        },
        { status: 400 }
      );
    }

    if (donorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      return NextResponse.json(
        { error: "Adresse e-mail invalide." },
        { status: 400 }
      );
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
      request.nextUrl.origin;

    const session = await createCheckoutSession({
      amount,
      currency: "XOF",
      description: "Don en soutien à l'association CAP CONSCIENT",
      customerName: donorName || undefined,
      customerEmail: donorEmail || undefined,
      returnUrl: `${origin}/agir?don=retour`,
    });

    return NextResponse.json({
      checkoutUrl: session.checkout_url,
      sessionId: session.id,
      status: session.status,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Impossible d'initialiser le paiement.";
    const isMissingConfig = message.includes("SASPAY_SECRET_KEY");

    return NextResponse.json(
      {
        error: isMissingConfig
          ? "La passerelle de don SasPay n'est pas encore configurée (SASPAY_SECRET_KEY manquante)."
          : message,
      },
      { status: isMissingConfig ? 503 : 502 }
    );
  }
}
