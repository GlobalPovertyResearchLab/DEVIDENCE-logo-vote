/**
 * DEVIDENCE logo vote: receives votes from the website and saves them to this Google Sheet.
 *
 * Setup (see README.md for the full steps):
 *   1. Open the Google Sheet that should hold the votes.
 *   2. Extensions > Apps Script, paste this whole file, save.
 *   3. Deploy > New deployment > Web app.
 *      Execute as: Me.  Who has access: Anyone.
 *   4. Copy the web app URL and paste it into index.html (VOTE_ENDPOINT).
 *
 * Each browser sends a random voterKey. A second vote from the same browser
 * updates that person's row instead of adding a new one.
 */
var SHEET_NAME = 'Votes';
var HEADERS = ['Last updated', 'Name', 'Concept', 'Palette', 'Comment', 'Voter key', 'First voted'];
var CONCEPTS = ['forest', 'abacus', 'binomial'];
var PALETTES = ['C', 'D', 'F'];
var LABELS = { forest: 'Forest plot', abacus: 'Abacus', binomial: 'Binomial cube', C: 'Ribbons', D: 'Aurora', F: 'Ink Navy' };

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean_(value, max) {
  return String(value == null ? '' : value).replace(/^[=+\-@]/, "'$&").slice(0, max);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var concept = CONCEPTS.indexOf(data.concept) >= 0 ? data.concept : '';
    var palette = PALETTES.indexOf(data.palette) >= 0 ? data.palette : '';
    var name = clean_(data.name, 80).trim();
    var key = clean_(data.voterKey, 80);
    if (!name || !concept || !palette || !key) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'missing fields' })).setMimeType(ContentService.MimeType.JSON);
    }
    var sheet = getSheet_();
    var now = new Date();
    var row = [now, name, LABELS[concept], LABELS[palette], clean_(data.comment, 1000), key];
    var last = sheet.getLastRow();
    var found = -1;
    if (last > 1) {
      var keys = sheet.getRange(2, 6, last - 1, 1).getValues();
      for (var i = 0; i < keys.length; i++) { if (keys[i][0] === key) { found = i + 2; break; } }
    }
    if (found > 0) {
      sheet.getRange(found, 1, 1, row.length).setValues([row]);
    } else {
      sheet.appendRow(row.concat([now]));
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('DEVIDENCE logo vote endpoint is running.');
}
