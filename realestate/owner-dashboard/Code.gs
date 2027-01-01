const CONFIG = {
  spreadsheetId: 'PASTE_GOOGLE_SHEET_ID_HERE',
  leadsSheet: 'Leads',
  trafficSheet: 'Traffic'
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('Lead dashboard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getDashboardData() {
  const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
  const leads = readObjects_(ss.getSheetByName(CONFIG.leadsSheet));
  const traffic = readObjects_(ss.getSheetByName(CONFIG.trafficSheet));
  const now = new Date();
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const bySource = {};
  const visitsBySource = {};
  traffic.forEach(r => {
    const source = String(r.Source || 'direct');
    const time = new Date(r.Time);
    if (r.Event === 'landing_view') visitsBySource[source] = (visitsBySource[source] || 0) + 1;
    if (r.Event === 'lead_submitted') bySource[source] = (bySource[source] || 0) + 1;
  });
  const todayLeads = leads.filter(l => new Date(l['Created At']) >= dayStart).length;
  const monthClosed = leads.filter(l => String(l.Stage).toLowerCase() === 'deal closed' && new Date(l['Updated At']) >= monthStart).length;
  const todayViews = traffic.filter(r => r.Event === 'landing_view' && new Date(r.Time) >= dayStart).length;
  return {
    refreshedAt: now.toISOString(), todayLeads, monthClosed, todayViews,
    leads: leads.sort((a, b) => new Date(b['Created At']) - new Date(a['Created At'])).slice(0, 200),
    sources: Object.keys(bySource).sort().map(source => ({source, visits: visitsBySource[source] || 0, enquiries: bySource[source] || 0})),
    visitsBySource, bySource
  };
}

function readObjects_(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return [];
  const data = sheet.getDataRange().getValues();
  const headers = data.shift();
  return data.filter(row => row.some(v => v !== '')).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i] instanceof Date ? row[i].toISOString() : row[i]);
    return obj;
  });
}
