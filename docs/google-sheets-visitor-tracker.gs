/**
 * Google Apps Script for Kavya Varsini's Private Visitor Dashboard (Google Sheets)
 *
 * Setup:
 * 1. Create a new Google Sheet in Google Drive (e.g., "Portfolio Visitors").
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file and click Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec) and add it in Vercel as:
 *    VITE_GOOGLE_SCRIPT_URL = <your_web_app_url>
 */

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || "{}");
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // ------------------------------------------------------------------
    // Tab 1: "Visitors Summary" (1 clean row per unique visitor email)
    // ------------------------------------------------------------------
    var summarySheet = ss.getSheetByName("Visitors Summary") || ss.insertSheet("Visitors Summary");
    if (summarySheet.getLastRow() === 0) {
      summarySheet.appendRow([
        "Name",
        "Email",
        "Role",
        "Company / Organisation",
        "Total Visits",
        "Status",
        "First Visit (IST)",
        "Latest Visit (IST)",
      ]);
      summarySheet.getRange(1, 1, 1, 8).setFontWeight("bold");
      summarySheet.setFrozenRows(1);
    }

    var emailKey = String(payload.email || "").trim().toLowerCase();
    var istTime = payload.istTime || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    var visitCount = Number(payload.visitCount || 1);
    var status = visitCount > 1 ? "Repeat Visitor" : "New Visitor";

    var lastSummaryRow = summarySheet.getLastRow();
    var matchedRow = -1;

    if (lastSummaryRow > 1 && emailKey) {
      var emails = summarySheet.getRange(2, 2, lastSummaryRow - 1, 1).getValues();
      for (var i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).trim().toLowerCase() === emailKey) {
          matchedRow = i + 2;
          break;
        }
      }
    }

    if (matchedRow !== -1) {
      var existingCount = Number(summarySheet.getRange(matchedRow, 5).getValue() || 1);
      var updatedCount = Math.max(existingCount + 1, visitCount);
      summarySheet.getRange(matchedRow, 1).setValue(payload.name || "");
      summarySheet.getRange(matchedRow, 3).setValue(payload.role || "");
      summarySheet.getRange(matchedRow, 4).setValue(payload.company || "");
      summarySheet.getRange(matchedRow, 5).setValue(updatedCount);
      summarySheet.getRange(matchedRow, 6).setValue("Repeat Visitor");
      summarySheet.getRange(matchedRow, 8).setValue(istTime);
    } else {
      summarySheet.appendRow([
        payload.name || "",
        payload.email || "",
        payload.role || "",
        payload.company || "",
        visitCount,
        status,
        istTime,
        istTime,
      ]);
    }

    // ------------------------------------------------------------------
    // Tab 2: "Visit Log" (Chronological audit log of every entry)
    // ------------------------------------------------------------------
    var logSheet = ss.getSheetByName("Visit Log") || ss.insertSheet("Visit Log");
    if (logSheet.getLastRow() === 0) {
      logSheet.appendRow([
        "Timestamp (IST)",
        "Visit #",
        "Visit Type",
        "Name",
        "Email",
        "Role",
        "Company / Organisation",
        "Origin",
      ]);
      logSheet.getRange(1, 1, 1, 8).setFontWeight("bold");
      logSheet.setFrozenRows(1);
    }

    logSheet.appendRow([
      istTime,
      visitCount,
      status,
      payload.name || "",
      payload.email || "",
      payload.role || "",
      payload.company || "",
      payload.origin || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
