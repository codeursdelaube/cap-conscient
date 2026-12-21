import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";

function xmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    };
    return entities[character];
  });
}

function cell(value: string | Date) {
  const text = value instanceof Date ? value.toISOString() : value;
  return `<Cell><Data ss:Type="String">${xmlEscape(text)}</Data></Cell>`;
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  try {
    const registrations = await getPrisma().registration.findMany({
      orderBy: { submittedAt: "desc" },
      select: {
        type: true,
        fullName: true,
        email: true,
        phone: true,
        city: true,
        profession: true,
        domain: true,
        availability: true,
        motivation: true,
        submittedAt: true,
      },
    });

    const headers = [
      "Type", "Nom complet", "Adresse e-mail", "Téléphone / WhatsApp", "Ville / Quartier",
      "Profession / compétences", "Domaine", "Disponibilité", "Motivation", "Date d'inscription",
    ];
    const rows = [
      headers,
      ...registrations.map((item) => [
        item.type === "benevolat" ? "Bénévolat" : "Adhésion",
        item.fullName,
        item.email,
        item.phone,
        item.city,
        item.profession,
        item.domain,
        item.availability,
        item.motivation,
        item.submittedAt,
      ]),
    ];
    const table = rows
      .map((row) => `<Row>${row.map(cell).join("")}</Row>`)
      .join("");
    const workbook = `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Inscriptions"><Table>${table}</Table></Worksheet>
</Workbook>`;

    return new Response(workbook, {
      headers: {
        "Content-Type": "application/vnd.ms-excel; charset=utf-8",
        "Content-Disposition": 'attachment; filename="inscriptions-cap-conscient.xls"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "unknown";
    console.error("[publish] Failed to export registrations", { code });
    return NextResponse.json({ error: "Export momentanément indisponible." }, { status: 503 });
  }
}
