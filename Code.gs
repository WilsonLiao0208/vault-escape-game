// Venture Quest – Business Innovation Challenge (Google Apps Script back end)
// Every finished level is saved as one row in the "Attempts" sheet (create),
// the page lists all attempts (read), and players can edit their reflection later (update).
const FIELDS = ['ID','Player','Level','LevelTitle','Answers','Correct','Total','Score','Accuracy','Ending','Reflection','CreatedAt','UpdatedAt'];
const LEVELS = 5;

// Run once from the editor (Run ▶ setup) in the Apps Script project bound to your Google Sheet.
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('Attempts') || ss.insertSheet('Attempts');
  if (!sh.getLastRow()) {
    sh.getRange(1, 1, 1, FIELDS.length).setValues([FIELDS]).setBackground('#1f3b57').setFontColor('white');
    sh.setFrozenRows(1);
  }
  check_(sh);
  const p = PropertiesService.getScriptProperties();
  p.setProperty('DB', ss.getId());
  if (!p.getProperty('API_TOKEN')) p.setProperty('API_TOKEN', Utilities.getUuid() + Utilities.getUuid().slice(0, 8));
  Logger.log('API_TOKEN = ' + p.getProperty('API_TOKEN') + '   (put it in the local .env as GAS_TOKEN)');
}

// Lets the local version (server.js) save its history to this Google Sheet.
// Needs the web app deployed with access "Anyone"; every call must carry API_TOKEN.
function doPost(e) {
  const out = x => ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);
  try {
    const q = JSON.parse(e.postData.contents), t = PropertiesService.getScriptProperties().getProperty('API_TOKEN');
    if (!t || q.token !== t) return out({ error: 'Google Sheet: wrong token.' });
    if (q.action === 'listAttempts') return out({ result: listAttempts() });
    if (q.action === 'saveAttempt') return out({ result: saveAttempt(q.data || {}) });
    if (q.action === 'updateReflection') return out({ result: updateReflection(q.data || {}) });
    return out({ error: 'Unknown action.' });
  } catch (err) { return out({ error: String(err.message || err) }); }
}

function check_(sh) {
  if (!sh || JSON.stringify(sh.getRange(1, 1, 1, FIELDS.length).getDisplayValues()[0]) !== JSON.stringify(FIELDS))
    throw Error('Check the Attempts headers.');
  return sh;
}
function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('DB');
  if (!id) throw Error('Run setup first.');
  return check_(SpreadsheetApp.openById(id).getSheetByName('Attempts'));
}
function clean_(v) { v = String(v == null ? '' : v).trim(); return /^[=+@'-]/.test(v) ? "'" + v : v; }

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Venture Quest')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// READ: all attempts, newest first
function listAttempts() {
  return sheet_().getDataRange().getDisplayValues().slice(1).filter(r => r[0])
    .map(r => Object.fromEntries(FIELDS.map((k, i) => [k, r[i] || '']))).reverse();
}

// CREATE: one finished level
function saveAttempt(x) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet_();
    const player = String(x.Player || '').trim(), level = Number(x.Level), correct = Number(x.Correct), total = Number(x.Total);
    if (!player || player.length > 40) throw Error('Enter a player name (max 40 characters).');
    if (!(level >= 1 && level <= LEVELS) || !(total > 0 && total <= 20) || !(correct >= 0 && correct <= total) || !Number.isInteger(correct))
      throw Error('Invalid level or score.');
    const answers = String(x.Answers || '');
    if (answers.split(';').filter(Boolean).length !== total || answers.length > 2000) throw Error('Answers do not match the number of questions.');
    // Score and accuracy are recalculated here, so the sheet never stores a score the answers do not support.
    if ((answers.match(/✓/g) || []).length !== correct) throw Error('Correct count does not match the answers.');
    const now = new Date().toISOString();
    const row = {
      ID: Utilities.getUuid(), Player: player, Level: String(level), LevelTitle: String(x.LevelTitle || '').slice(0, 80),
      Answers: answers, Correct: String(correct), Total: String(total),
      Score: String(Math.round(100 * correct / total)), Accuracy: (100 * correct / total).toFixed(0) + '%',
      Ending: String(x.Ending || '').slice(0, 80), Reflection: String(x.Reflection || '').slice(0, 1000),
      CreatedAt: now, UpdatedAt: now
    };
    sh.getRange(sh.getLastRow() + 1, 1, 1, FIELDS.length).setNumberFormat('@').setValues([FIELDS.map(k => clean_(row[k]))]);
    SpreadsheetApp.flush();
    return row;
  } finally { lock.releaseLock(); }
}

// UPDATE: edit the reflection note of an attempt
function updateReflection(x) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet_(), rows = sh.getDataRange().getDisplayValues();
    const i = rows.findIndex((r, j) => j > 0 && r[0] === x.ID);
    if (i < 1) throw Error('Record not found. Reload.');
    if (rows[i][12] !== x.UpdatedAt) throw Error('Record changed. Reload before editing.');
    const text = String(x.Reflection || '').trim();
    if (text.length > 1000) throw Error('Reflection is too long (max 1000 characters).');
    const now = new Date().toISOString();
    sh.getRange(i + 1, 11).setNumberFormat('@').setValue(clean_(text));
    sh.getRange(i + 1, 13).setNumberFormat('@').setValue(now);
    SpreadsheetApp.flush();
    return { ID: x.ID, Reflection: text, UpdatedAt: now };
  } finally { lock.releaseLock(); }
}
