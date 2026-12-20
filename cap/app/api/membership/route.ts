import { NextRequest, NextResponse } from "next/server";

interface MembershipPayload {
  type?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  profession?: string;
  domain?: string;
  availability?: string;
  motivation?: string;
  recaptchaToken?: string;
  recaptchaAction?: string;
  website?: string; // honeypot
}

const RECAPTCHA_MIN_SCORE = 0.5;

async function verifyRecaptchaV3(
  token: string,
  secretKey: string,
  expectedAction?: string
): Promise<boolean> {
  const params = new URLSearchParams({
    secret: secretKey,
    response: token,
  });

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);
  if (!data?.success) return false;
  if (typeof data?.score === "number" && data.score < RECAPTCHA_MIN_SCORE) {
    return false;
  }
  if (expectedAction && data?.action && data.action !== expectedAction) {
    return false;
  }
  return true;
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as MembershipPayload | null;
  if (!body) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot anti-spam check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const type = body.type === "benevolat" ? "Bénévolat" : "Adhésion";
  const fullName = (body.fullName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const city = (body.city ?? "").trim();
  const profession = (body.profession ?? "").trim();
  const domain = (body.domain ?? "").trim();
  const availability = (body.availability ?? "").trim();
  const motivation = (body.motivation ?? "").trim();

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
  if (phone.length < 6) {
    return NextResponse.json(
      { error: "Veuillez saisir un numéro de téléphone valide." },
      { status: 400 }
    );
  }

  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (recaptchaSecret) {
    const token = (body.recaptchaToken ?? "").trim();
    const expectedAction =
      type === "Adhésion" ? "adhesion_submit" : "benevolat_submit";
    if (!token) {
      return NextResponse.json(
        { error: "Veuillez valider le reCAPTCHA avant d'envoyer le formulaire." },
        { status: 400 }
      );
    }
    const valid = await verifyRecaptchaV3(token, recaptchaSecret, expectedAction);
    if (!valid) {
      return NextResponse.json(
        { error: "La vérification reCAPTCHA a échoué. Veuillez réessayer." },
        { status: 400 }
      );
    }
  }

  // Format structuré prêt pour une ligne Excel (Google Sheets / Power Automate / Make)
  const excelRow = {
    submittedAt: new Date().toISOString(),
    type,
    nomComplet: fullName,
    email,
    telephone: phone,
    villeQuartier: city,
    professionCompetences: profession,
    domaineInteret: domain,
    disponibilite: type === "Bénévolat" ? availability || "À préciser" : "Membre",
    motivation,
  };

  const excelWebhookUrl = process.env.EXCEL_WEBHOOK_URL?.trim();
  if (excelWebhookUrl) {
    try {
      const webhookSecret = process.env.EXCEL_WEBHOOK_SECRET?.trim();
      const forwardRes = await fetch(excelWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...excelRow, webhookSecret }),
        cache: "no-store",
      });
      const forwardBody = await forwardRes.json().catch(() => null);
      if (!forwardRes.ok || forwardBody?.ok === false) {
        return NextResponse.json(
          { error: "Erreur lors de l'enregistrement vers le fichier Excel." },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Impossible de joindre le connecteur Excel." },
        { status: 502 }
      );
    }
  } else {
    console.info("[CAP CONSCIENT] Nouvelle inscription (Excel non connecté):", excelRow);
  }

  return NextResponse.json({
    ok: true,
    type,
    excelConnected: Boolean(excelWebhookUrl),
  });
}
