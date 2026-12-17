/**
 * Receives CAP CONSCIENT membership and volunteer form submissions and appends
 * them to the Google Sheet configured in Script Properties.
 *
 * Script Properties required:
 *   SPREADSHEET_ID = 1XSIBJf57eAv9NUhP82kf5XMZ7BwOxu5CuCllFyYtq7g
 *   WEBHOOK_SECRET = same value as EXCEL_WEBHOOK_SECRET in the website env
 * Optional:
 *   SHEET_NAME = destination tab name (defaults to the first tab)
 */
function doPost(e) {
  try {
    const properties = PropertiesService.getScriptProperties();
    const spreadsheetId = properties.getProperty("SPREADSHEET_ID");
    const expectedSecret = properties.getProperty("WEBHOOK_SECRET");
    if (!spreadsheetId || !expectedSecret) {
      return jsonResponse({ ok: false, error: "Missing script configuration." });
    }

    const row = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!row.webhookSecret || row.webhookSecret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized." });
    }

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const requestedName = properties.getProperty("SHEET_NAME");
    const sheet = requestedName
      ? spreadsheet.getSheetByName(requestedName)
      : spreadsheet.getSheets()[0];
    if (!sheet) {
      return jsonResponse({ ok: false, error: "Destination tab not found." });
    }

    const headers = [
      "Date d'envoi",
      "Type",
      "Nom complet",
      "E-mail",
      "Téléphone",
      "Ville / quartier",
      "Profession / compétences",
      "Domaine d'intérêt",
      "Disponibilité",
      "Motivation",
    ];
    const values = [
      row.submittedAt || new Date().toISOString(),
      row.type || "",
      row.nomComplet || "",
      row.email || "",
      row.telephone || "",
      row.villeQuartier || "",
      row.professionCompetences || "",
      row.domaineInteret || "",
      row.disponibilite || "",
      row.motivation || "",
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      if (sheet.getLastRow() === 0) sheet.appendRow(headers);
      sheet.appendRow(values);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: "Unable to append the row." });
  }
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
