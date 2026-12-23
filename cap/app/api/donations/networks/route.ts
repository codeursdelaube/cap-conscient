import { NextResponse } from "next/server";
import { getPaymentCountries } from "@/lib/saspay";

export async function GET() {
  try {
    const countries = await getPaymentCountries();
    return NextResponse.json({ countries }, { headers: { "Cache-Control": "private, max-age=300" } });
  } catch (error) {
    console.error("[donations] SasPay networks unavailable", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return NextResponse.json(
      { error: "Les moyens de paiement sont momentanément indisponibles." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
