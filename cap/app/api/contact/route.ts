import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;
  if (!body) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot anti-spam
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName = (body.fullName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (fullName.length < 2) {
    return NextResponse.json(
      { error: "Veuillez saisir votre nom complet." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Veuillez saisir une adresse e-mail valide." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Veuillez écrire un message d'au moins 10 caractères." },
      { status: 400 }
    );
  }

  const entry = {
    submittedAt: new Date().toISOString(),
    fullName,
    email,
    phone,
    subject: subject || "Contact général",
    message,
  };

  console.info("[CAP CONSCIENT] Nouveau message de contact:", entry);

  return NextResponse.json({ ok: true });
}
