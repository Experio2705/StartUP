const CONFIG = {
  spreadsheetId: 'PASTE_GOOGLE_SHEET_ID_HERE',
  leadsSheet: 'Leads',
  eventsSheet: 'Traffic',
  settingsSheet: 'Settings'
};

const LEAD_HEADERS = [
  'Lead ID', 'Created At', 'Updated At', 'Name', 'Phone', 'Source',
  'Campaign', 'Content', 'Term', 'Budget', 'Area', 'BHK', 'Message Consent',
  'Consent At', 'Stage', 'Portal Email ID', 'Notes'
];
const TRAFFIC_HEADERS = ['Time', 'Source', 'Campaign', 'Content', 'Term', 'Event'];

function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Index');
  t.source = cleanSource_(e && e.parameter && e.parameter.src);
  t.campaign = cleanText_(e && e.parameter && (e.parameter.utm_campaign || e.parameter.campaign), 150);
  t.content = cleanText_(e && e.parameter && e.parameter.utm_content, 150);
  t.term = cleanText_(e && e.parameter && e.parameter.utm_term, 150);
  t.businessName = getSetting_('business_name') || 'Real Estate Enquiries';
  return t.evaluate().setTitle(t.businessName + ' | Enquiry');
}

function logLandingView(data) {
  data = data || {};
  appendTraffic_({
    source: cleanSource_(data.source), campaign: cleanText_(data.campaign, 150),
    content: cleanText_(data.content, 150), term: cleanText_(data.term, 150), event: 'landing_view'
  });
  return { ok: true };
}

function submitLead(data) {
  data = data || {};
  const name = cleanText_(data.name, 100);
  const phone = normalizePhone_(data.phone);
  const source = cleanSource_(data.source);
  if (!name) throw new Error('Please enter your name.');
  if (!phone) throw new Error('Enter a valid 10 digit Indian mobile number.');
  if (data.consent !== true) throw new Error('Please agree before we contact you on WhatsApp.');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = getSheet_(CONFIG.leadsSheet, LEAD_HEADERS);
    const values = sheet.getDataRange().getValues();
    const headers = values[0];
    const phoneCol = headers.indexOf('Phone');
    const found = values.slice(1).findIndex(row => normalizePhone_(row[phoneCol]) === phone);
    const now = new Date();
    const fields = {
      'Updated At': now, 'Name': name, 'Phone': phone, 'Source': source,
      'Campaign': cleanText_(data.campaign, 150), 'Content': cleanText_(data.content, 150),
      'Term': cleanText_(data.term, 150), 'Budget': cleanText_(data.budget, 80),
      'Area': cleanText_(data.area, 100), 'BHK': cleanText_(data.bhk, 20),
      'Message Consent': 'Yes', 'Consent At': now
    };
    let leadId;
    if (found >= 0) {
      const rowNum = found + 2;
      leadId = values[found + 1][headers.indexOf('Lead ID')];
      Object.keys(fields).forEach(key => sheet.getRange(rowNum, headers.indexOf(key) + 1).setValue(fields[key]));
      const noteCol = headers.indexOf('Notes') + 1;
      const oldNote = String(sheet.getRange(rowNum, noteCol).getValue() || '');
      sheet.getRange(rowNum, noteCol).setValue((oldNote ? oldNote + '\n' : '') + 'Repeat enquiry received ' + now.toISOString() + ' from ' + source + '.');
    } else {
      leadId = Utilities.getUuid();
      fields['Lead ID'] = leadId;
      fields['Created At'] = now;
      fields['Stage'] = 'New';
      fields['Portal Email ID'] = '';
      fields['Notes'] = '';
      sheet.appendRow(headers.map(h => fields[h] === undefined ? '' : fields[h]));
    }
    appendTraffic_({ source, campaign: fields.Campaign, content: fields.Content, term: fields.Term, event: 'lead_submitted' });
    return { ok: true, leadId };
  } finally {
    lock.releaseLock();
  }
}

function appendTraffic_(event) {
  const sheet = getSheet_(CONFIG.eventsSheet, TRAFFIC_HEADERS);
  sheet.appendRow([new Date(), event.source || 'direct', event.campaign || '', event.content || '', event.term || '', event.event || 'unknown']);
}

function getSetting_(key) {
  const sheet = getSheet_(CONFIG.settingsSheet, ['Key', 'Value']);
  const rows = sheet.getDataRange().getValues();
  const row = rows.slice(1).find(r => String(r[0]).trim() === key);
  return row ? String(row[1] || '') : '';
}

function getSheet_(name, headers) {
  const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) sheet.appendRow(headers);
  return sheet;
}

function cleanSource_(value) {
  const s = cleanText_(value, 50).toLowerCase();
  return s.replace(/[^a-z0-9_-]/g, '') || 'direct';
}
function cleanText_(value, max) { return String(value == null ? '' : value).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 150); }
function normalizePhone_(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.slice(0, 2) === '91') digits = digits.slice(2);
  if (digits.length === 11 && digits[0] === '0') digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? '+91' + digits : '';
}
