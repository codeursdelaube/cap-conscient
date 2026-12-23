import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession, createSoftpayPayment, getPaymentCountries, SasPayApiError } from "@/lib/saspay";

const MIN_DONATION_AMOUNT = 100;
const MAX_DONATION_AMOUNT = 10_000_000;
const MAX_BODY_BYTES = 8 * 1024;

export async function POST(request: NextRequest) {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "La demande est trop volumineuse." }, { status: 413 });
  }

  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ error: "Format de demande invalide." }, { status: 415 });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "La demande est trop volumineuse." }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const body = parsed as Record<string, unknown>;
  const amount = body.amount;
  if (
    (body.donorName !== undefined && body.donorName !== null && typeof body.donorName !== "string") ||
    (body.donorEmail !== undefined && body.donorEmail !== null && typeof body.donorEmail !== "string")
  ) {
    return NextResponse.json({ error: "Les coordonnées du donateur sont invalides." }, { status: 400 });
  }
  const donorName = typeof body.donorName === "string" ? body.donorName.trim() : "";
  const donorEmail = typeof body.donorEmail === "string" ? body.donorEmail.trim() : "";
  const phoneInput = typeof body.phone === "string" ? body.phone.trim() : "";
  const phone = phoneInput.replace(/[\s()-]/g, "");
  const country = typeof body.country === "string" ? body.country.trim().toUpperCase() : "";
  const network = typeof body.network === "string" ? body.network.trim() : "";
  const prepaymentOtp = typeof body.prepaymentOtp === "string" ? body.prepaymentOtp.trim() : "";
  const attemptId = typeof body.attemptId === "string" ? body.attemptId.trim() : "";

  if (typeof amount !== "number" || !Number.isSafeInteger(amount) || amount < MIN_DONATION_AMOUNT || amount > MAX_DONATION_AMOUNT) {
    return NextResponse.json(
      { error: `Le montant doit être un nombre entier compris entre ${MIN_DONATION_AMOUNT} et ${MAX_DONATION_AMOUNT.toLocaleString("fr-FR")}.` },
      { status: 400 }
    );
  }
  if (donorName.length > 120) {
    return NextResponse.json({ error: "Le nom est trop long." }, { status: 400 });
  }
  if (donorEmail && (donorEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail))) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }
  if (!/^[A-Z]{2}$/.test(country)) {
    return NextResponse.json({ error: "Choisissez un pays disponible." }, { status: 400 });
  }
  if (!/^[a-z0-9_-]{2,80}$/i.test(network)) {
    return NextResponse.json({ error: "Veuillez choisir un opérateur disponible." }, { status: 400 });
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(attemptId)) {
    return NextResponse.json({ error: "Veuillez réessayer le paiement." }, { status: 400 });
  }

  try {
    const countries = await getPaymentCountries();
    const selectedCountry = countries.find((item) => item.code === country);
    if (!selectedCountry) {
      return NextResponse.json({ error: "Choisissez un pays disponible." }, { status: 400 });
    }
    if (network === "card") {
      const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
      const localHost = ["localhost", "127.0.0.1", "::1"].includes(request.nextUrl.hostname);
      const returnOrigin = localHost ? request.nextUrl.origin : configuredOrigin || "https://capconscient.org";
      const session = await createCheckoutSession({
        amount,
        currency: selectedCountry.currency,
        country: selectedCountry.code,
        description: "Don à CAP CONSCIENT",
        customerName: donorName || undefined,
        customerEmail: donorEmail || undefined,
        returnUrl: `${returnOrigin}/faire-un-don?don=retour&attempt=${encodeURIComponent(attemptId)}`,
      });
      return NextResponse.json({ paymentId: session.id, status: "PENDING", checkoutUrl: session.checkout_url });
    }
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return NextResponse.json({ error: "Numéro au format international requis (ex. +228…)." }, { status: 400 });
    }
    const selectedNetwork = selectedCountry?.networks.find((item) => item.code === network);
    if (!selectedNetwork) {
      return NextResponse.json({ error: "Cet opérateur n'est pas disponible dans le pays sélectionné." }, { status: 400 });
    }
    if (selectedNetwork.requiresOtp && !/^\d{4,12}$/.test(prepaymentOtp)) {
      return NextResponse.json({ error: "Saisissez le code de paiement obtenu auprès de votre opérateur." }, { status: 400 });
    }
    const payment = await createSoftpayPayment({
      amount,
      country: selectedCountry.code,
      currency: selectedCountry.currency,
      customerName: donorName || "Donateur CAP CONSCIENT",
      customerEmail: donorEmail || undefined,
      customerPhone: phone,
      network,
      ...(selectedNetwork.requiresOtp ? { prepaymentOtp } : {}),
    }, attemptId);
    if (payment.checkout_url) {
      return NextResponse.json(
        { error: "Cet opérateur nécessite une page externe. Choisissez un autre opérateur Mobile Money." },
        { status: 409 }
      );
    }
    return NextResponse.json({
      paymentId: payment.id,
      status: payment.status,
      instructions: payment.instructions,
      ...(payment.checkout_url ? { checkoutUrl: payment.checkout_url } : {}),
    });
  } catch (error) {
    const missingConfig = error instanceof Error && error.message.includes("SASPAY_SECRET_KEY");
    const providerError = error instanceof SasPayApiError ? error : null;
    console.error("[donations] Checkout initialization failed", {
      name: error instanceof Error ? error.name : "UnknownError",
      configurationMissing: missingConfig,
      ...(providerError ? {
        providerStatus: providerError.status,
        providerCode: providerError.code ?? "unknown",
        ...(providerError.providerMessage ? { providerMessage: providerError.providerMessage } : {}),
        ...(providerError.providerFields.length ? { providerFields: providerError.providerFields } : {}),
      } : {}),
    });
    if (providerError?.code === "prepayment_otp_missing") {
      return NextResponse.json(
        { error: "Cet opérateur demande un code de confirmation préalable. Choisissez un autre opérateur ou contactez-nous." },
        { status: 422 },
      );
    }
    if (providerError?.code === "api_key_scope_forbidden") {
      return NextResponse.json(
        { error: "Le paiement est momentanément indisponible. Réessayez dans quelques instants." },
        { status: 503 },
      );
    }
    if (providerError?.status === 401 || providerError?.status === 403) {
      return NextResponse.json(
        { error: "Le paiement est momentanément indisponible. Réessayez dans quelques instants." },
        { status: 503 },
      );
    }
    if (providerError?.status === 422) {
      return NextResponse.json(
        { error: network === "card"
          ? "Le paiement par carte n'a pas pu être lancé. Essayez à nouveau ou choisissez un autre moyen de paiement."
          : "Vérifiez le numéro, l'opérateur et le code demandé, puis réessayez." },
        { status: 422 },
      );
    }
    if (providerError?.status === 409) {
      return NextResponse.json(
        { error: "Cette tentative de paiement existe déjà. Attendez son résultat avant d'en démarrer une autre." },
        { status: 409 },
      );
    }
    if (providerError?.status === 429) {
      return NextResponse.json(
        { error: "Trop de tentatives rapprochées. Attendez quelques instants avant de réessayer." },
        { status: 429 },
      );
    }
    return NextResponse.json(
      { error: "Le paiement est momentanément indisponible. Réessayez dans quelques instants." },
      { status: missingConfig ? 503 : 502 }
    );
  }
}
