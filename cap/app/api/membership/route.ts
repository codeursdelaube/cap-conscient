import { NextRequest, NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";

interface RegistrationPayload {
  type?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  profession?: string;
  domain?: string;
  availability?: string;
  motivation?: string;
  website?: string;
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as RegistrationPayload | null;
  if (!body) return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  if (body.website?.trim()) return NextResponse.json({ ok: true });
  if (body.type !== "benevolat" && body.type !== "adhesion") {
    return NextResponse.json({ error: "Type d'inscription invalide." }, { status: 400 });
  }

  const fullName = (body.fullName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const city = (body.city ?? "").trim();
  const profession = (body.profession ?? "").trim();
  const domain = (body.domain ?? "").trim();
  const availability = (body.availability ?? "").trim();
  const motivation = (body.motivation ?? "").trim();

  if (fullName.length < 2 || fullName.length > 160) {
    return NextResponse.json({ error: "Veuillez saisir votre nom complet." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Veuillez saisir une adresse e-mail valide." }, { status: 400 });
  }
  if (phone.length < 6 || phone.length > 40) {
    return NextResponse.json({ error: "Veuillez saisir un numéro de téléphone valide." }, { status: 400 });
  }

  try {
    const registration = await getPrisma().registration.create({
      data: { type: body.type, fullName, email, phone, city, profession, domain, availability, motivation },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, id: registration.id });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    const name = error instanceof Error ? error.name : "UnknownError";
    const rawMessage = error instanceof Error ? error.message : String(error);
    const message = rawMessage
      .replace(/postgres(?:ql)?:\/\/[^\s@]+@/gi, "postgresql://[credentials-redacted]@")
      .slice(0, 500);
    const meta = error && typeof error === "object" && "meta" in error
      ? (error as { meta?: unknown }).meta
      : undefined;
    const safeMeta = meta && typeof meta === "object"
      ? Object.fromEntries(
          Object.entries(meta).filter(([key]) =>
            ["code", "message", "cause", "modelName", "driverAdapterError"].includes(key)
          )
        )
      : meta;
    const metaMessage = JSON.stringify(safeMeta ?? null)
      .replace(/postgres(?:ql)?:\/\/[^\s@]+@/gi, "postgresql://[credentials-redacted]@")
      .slice(0, 700);
    console.error("[membership] Failed to save registration", { code, name, message, meta: metaMessage });
    return NextResponse.json(
      { error: "Votre inscription n'a pas pu être enregistrée. Réessayez dans quelques instants." },
      { status: 503 }
    );
  }
}
