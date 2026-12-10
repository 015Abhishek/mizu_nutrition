const SHEET_NAME = "Leads";
const HEADERS = [
  "Timestamp",
  "Type",
  "Full Name",
  "Mobile",
  "Email",
  "Service / Health Goal",
  "Preferred Date",
  "Preferred Time",
  "Message / Notes",
];

function getOrCreateLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const sheet = getOrCreateLeadsSheet();

    sheet.appendRow([
      new Date(),
      data.type || "",
      data.fullName || "",
      data.mobileNumber || "",
      data.email || "",
      data.serviceOrGoal || "",
      data.preferredDate || "",
      data.preferredTime || "",
      data.messageOrNotes || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
