const SHEET_NAME = "Waitlist";

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const body = JSON.parse(e.postData.contents || "{}");

  sheet.appendRow([
    body.timestamp || new Date().toISOString(),
    body.email || "",
    body.company || "",
    body.role || "",
    body.reportType || "",
    body.source || "assurewright-landing"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, position: Math.max(sheet.getLastRow() - 1, 0) }))
    .setMimeType(ContentService.MimeType.JSON);
}
