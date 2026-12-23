import { NextRequest, NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";

const MAX_BODY_BYTES = 16 * 1024;

function summarizeDatabaseError(error: unknown, depth = 0): unknown {
  if (depth > 3 || !error || typeof error !== "object") return undefined;
  const details = error as {
    name?: unknown;
    message?: unknown;
    code?: unknown;
    cause?: unknown;
    errors?: unknown;
  };
  const message = typeof details.message === "string"
    ? details.message.replace(/postgres(?:ql)?:\/\/[^\s@]+@/gi, "postgresql://[credentials-redacted]@").slice(0, 300)
    : undefined;
  return {
    name: typeof details.name === "string" ? details.name : undefined,
    code: typeof details.code === "string" ? details.code : undefined,
    message,
    cause: summarizeDatabaseError(details.cause, depth + 1),
    errors: Array.isArray(details.errors)
      ? details.errors.slice(0, 3).map((item) => summarizeDatabaseError(item, depth + 1))
      : undefined,
  };
}

function stringField(body: Record<string, unknown>, name: string): string | null {
  const value = body[name];
  if (value === undefined || value === null) return "";
  return typeof value === "string" ? value.trim() : null;
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ error: "Format de demande invalide." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Formulaire trop volumineux." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Formulaire trop volumineux." }, { status: 413 });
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
  if (body.website !== undefined && typeof body.website !== "string") {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }
  if (body.type !== "benevolat" && body.type !== "adhesion") {
    return NextResponse.json({ error: "Type d'inscription invalide." }, { status: 400 });
  }

  const fullName = stringField(body, "fullName");
  const email = stringField(body, "email");
  const phone = stringField(body, "phone");
  const city = stringField(body, "city");
  const profession = stringField(body, "profession");
  const domain = stringField(body, "domain");
  const availability = stringField(body, "availability");
  const motivation = stringField(body, "motivation");
  if ([fullName, email, phone, city, profession, domain, availability, motivation].some((value) => value === null)) {
    return NextResponse.json({ error: "Vérifiez les champs du formulaire." }, { status: 400 });
  }

  const values = {
    fullName: fullName!,
    email: email!,
    phone: phone!,
    city: city!,
    profession: profession!,
    domain: domain!,
    availability: availability!,
    motivation: motivation!,
  };

  if (values.fullName.length < 2 || values.fullName.length > 160) {
    return NextResponse.json({ error: "Veuillez saisir votre nom complet." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 254) {
    return NextResponse.json({ error: "Veuillez saisir une adresse e-mail valide." }, { status: 400 });
  }
  if (values.phone.length < 6 || values.phone.length > 40) {
    return NextResponse.json({ error: "Veuillez saisir un numéro de téléphone valide." }, { status: 400 });
  }
  if (
    values.city.length > 160 ||
    values.profession.length > 160 ||
    values.domain.length > 160 ||
    values.availability.length > 100 ||
    values.motivation.length > 4000
  ) {
    return NextResponse.json({ error: "Un ou plusieurs champs dépassent la longueur autorisée." }, { status: 400 });
  }

  try {
    const registration = await getPrisma().registration.create({
      data: { type: body.type, ...values },
      select: { id: true },
    });
    return NextResponse.json({ ok: true, id: registration.id });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    const name = error instanceof Error ? error.name : "UnknownError";
    const summary = summarizeDatabaseError(error);
    const meta = error && typeof error === "object" && "meta" in error
      ? (error as { meta?: unknown }).meta
      : undefined;
    const safeMeta = meta && typeof meta === "object"
      ? Object.fromEntries(Object.entries(meta).filter(([key]) => ["code", "message", "cause", "modelName"].includes(key)))
      : meta;
    console.error("[membership] Failed to save registration", { code, name, error: summary, meta: safeMeta });
    return NextResponse.json(
      { error: "Votre inscription n'a pas pu être enregistrée. Réessayez dans quelques instants." },
      { status: 503 }
    );
  }
}
