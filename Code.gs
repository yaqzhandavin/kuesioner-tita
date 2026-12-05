// Penerima data: tempel di Extensions > Apps Script pada Google Sheet Anda,
// lalu Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActive();
    const sh = ss.getSheetByName("Respons") || ss.insertSheet("Respons");
    let hdr = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    Object.keys(d).forEach(k => { if (hdr.indexOf(k) < 0) hdr.push(k); });
    sh.getRange(1, 1, 1, hdr.length).setValues([hdr]).setFontWeight("bold");
    sh.appendRow(hdr.map(k => d[k] === undefined ? "" : d[k]));
    return ContentService.createTextOutput("OK");
  } finally { lock.releaseLock(); }
}
