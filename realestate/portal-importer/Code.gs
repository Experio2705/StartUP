const CONFIG = {
  spreadsheetId: '', // Optional backup sheet ID. Leave blank to write directly to EstateFlow.
  portalLabel: 'portal-leads',
  portalDoneLabel: 'portal-done',
  maxEmailsPerRun: 100
};
const HEADERS = [
  'Lead ID', 'Created At', 'Updated At', 'Name', 'Phone', 'Source', 'Campaign', 'Content', 'Term',
  'Budget', 'Area', 'BHK', 'Message Consent', 'Consent At', 'Stage', 'Portal Email ID', 'Portal Listing ID', 'Property', 'Message', 'Notes'
];

// Set webhook URL and token in Apps Script Project Settings ? Script Properties.
function installPortalImportTrigger() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'importPortalLeads').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('importPortalLeads').timeBased().everyMinutes(5).create();
}

function importPortalLeads() {
  const cfg = PropertiesService.getScriptProperties().getProperties();
  const webhookUrl = cfg.ESTATEFLOW_PORTAL_WEBHOOK_URL || '';
  const webhookToken = cfg.ESTATEFLOW_PORTAL_WEBHOOK_TOKEN || '';
  if (Boolean(webhookUrl) !== Boolean(webhookToken)) throw new Error('Configure both the EstateFlow webhook URL and token.');
  if (!webhookUrl && !CONFIG.spreadsheetId) throw new Error('Configure an EstateFlow webhook or spreadsheet backup first.');

  const label = GmailApp.getUserLabelByName(CONFIG.portalLabel);
  if (!label) throw new Error('Create a Gmail label named ' + CONFIG.portalLabel + ' and apply it to 99acres lead emails.');
  let done = GmailApp.getUserLabelByName(CONFIG.portalDoneLabel);
  if (!done) done = GmailApp.createLabel(CONFIG.portalDoneLabel);
  const query = 'label:' + CONFIG.portalLabel + ' -label:' + CONFIG.portalDoneLabel + ' newer_than:30d';
  const threads = GmailApp.search(query, 0, CONFIG.maxEmailsPerRun);
  const sheet = CONFIG.spreadsheetId ? getLeadsSheet_() : null;
  let imported = 0;
  threads.forEach(thread => {
    thread.getMessages().forEach(message => {
      if (!/99acres/i.test(message.getFrom())) return;
      const parsed = parsePortalEmail_(message.getPlainBody(), message.getSubject());
      const phone = normalizePhone_(parsed.phone);
      if (!phone) throw new Error('Could not read a valid phone number from message ' + message.getId() + '. It remains unprocessed.');
      const now = message.getDate();
      const item = {
        responseId: message.getId(), name: cleanText_(parsed.name, 100) || 'Portal enquiry', phone,
        email: cleanText_(parsed.email, 160), listingId: cleanText_(parsed.listingId, 100),
        property: cleanText_(parsed.property, 180), message: cleanText_(parsed.message, 1000), createdAt: now.toISOString()
      };
      if (webhookUrl) sendToEstateFlow_(webhookUrl, webhookToken, item);
      if (sheet) appendBackupRow_(sheet, message, item, parsed);
      imported++;
    });
    thread.addLabel(done);
  });
  return imported;
}

function sendToEstateFlow_(url, token, item) {
  const response = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify({ leads: [item] })
  });
  const code = response.getResponseCode();
  if (code < 200 || code >= 300) throw new Error('EstateFlow returned HTTP ' + code + '. Message remains unprocessed and will retry.');
}

function appendBackupRow_(sheet, message, item, parsed) {
  const all = sheet.getDataRange().getValues();
  const emailCol = HEADERS.indexOf('Portal Email ID');
  if (all.slice(1).some(row => String(row[emailCol]) === message.getId())) return;
  const row = {
    'Lead ID': Utilities.getUuid(), 'Created At': message.getDate(), 'Updated At': message.getDate(),
    'Name': item.name, 'Phone': item.phone, 'Source': '99acres', 'Campaign': '', 'Content': '', 'Term': '',
    'Budget': '', 'Area': '', 'BHK': '', 'Message Consent': 'No', 'Consent At': '', 'Stage': 'New',
    'Portal Email ID': message.getId(), 'Portal Listing ID': item.listingId, 'Property': item.property,
    'Message': item.message, 'Notes': 'Imported automatically from 99acres email. WhatsApp consent not recorded.'
  };
  sheet.appendRow(HEADERS.map(h => row[h] === undefined ? '' : row[h]));
}

function getLeadsSheet_() {
  const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
  let sheet = ss.getSheetByName('Leads');
  if (!sheet) sheet = ss.insertSheet('Leads');
  if (!sheet.getLastRow()) sheet.appendRow(HEADERS);
  return sheet;
}

function parsePortalEmail_(body, subject) {
  const text = String(body || '');
  const phoneMatch = text.match(/(?:\+?91[\s-]?)?[6-9]\d(?:[\s-]?\d){8}/);
  const emailMatch = text.match(/(?:buyer\s*)?e-?mail(?:\s*id)?\s*[:\-]\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i);
  const nameMatch = text.match(/(?:name|buyer|customer)\s*[:\-]\s*([^\r\n]+)/i);
  const listingMatch = text.match(/\bG\d{8}\b/i) || String(subject || '').match(/\bG\d{8}\b/i);
  const propertyMatch = text.match(/(?:property|project|listing)\s*(?:name)?\s*[:\-]\s*([^\r\n]+)/i);
  return {
    phone: phoneMatch ? phoneMatch[0] : '', email: emailMatch ? emailMatch[1] : '',
    name: nameMatch ? nameMatch[1].trim() : '', listingId: listingMatch ? listingMatch[0].toUpperCase() : '',
    property: propertyMatch ? propertyMatch[1].trim() : '', message: text.slice(0, 1000), portal: '99acres'
  };
}

function normalizePhone_(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.slice(0, 2) === '91') digits = digits.slice(2);
  if (digits.length === 11 && digits[0] === '0') digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? '+91' + digits : '';
}
function cleanText_(value, max) { return String(value == null ? '' : value).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 150); }
