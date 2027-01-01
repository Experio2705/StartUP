import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { renderDashboard, renderEnquiryPage, renderPortalImportPage } from './view.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'data');
const dataFile = path.join(dataDir, 'store.json');
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || '127.0.0.1';
const now = new Date();

const initialData = {
  leads: [],
  traffic: [],
  properties: [{ id: 'PROP-G97001074', portal: '99acres', portalListingId: 'G97001074', title: 'MyHome', area: '', createdAt: now.toISOString() }]
};

await mkdir(dataDir, { recursive: true });
try { await readFile(dataFile, 'utf8'); }
catch { await writeFile(dataFile, JSON.stringify(initialData, null, 2)); }

async function readStore() {
  const store = JSON.parse(await readFile(dataFile, 'utf8'));
  store.properties = Array.isArray(store.properties) ? store.properties : [];
  let changed = false;
  const seededListing = store.properties.find(item => item.portal === '99acres' && item.portalListingId === 'G97001074');
  if (!seededListing) {
    store.properties.push({ id: 'PROP-G97001074', portal: '99acres', portalListingId: 'G97001074', title: 'MyHome', area: '', createdAt: new Date().toISOString() });
    changed = true;
  } else if (!seededListing.title) {
    seededListing.title = 'MyHome';
    changed = true;
  }
  if (changed) await saveStore(store);
  return store;
}
async function saveStore(store) { await writeFile(dataFile, JSON.stringify(store, null, 2)); }
function send(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify(payload));
}
async function readBody(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  if (!raw) return {};
  if ((req.headers['content-type'] || '').includes('application/x-www-form-urlencoded')) return Object.fromEntries(new URLSearchParams(raw));
  return JSON.parse(raw);
}
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  const input = String(text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted && char === '"' && input[i + 1] === '"') { field += '"'; i++; }
    else if (char === '"') quoted = !quoted;
    else if (char === ',' && !quoted) { row.push(field.trim()); field = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && input[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some(value => value)) rows.push(row);
      row = []; field = '';
    } else field += char;
  }
  row.push(field.trim());
  if (row.some(value => value)) rows.push(row);
  if (quoted) throw new Error('CSV contains an unfinished quoted field.');
  if (rows.length < 2) throw new Error('CSV needs a header and at least one lead row.');
  const norm = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const headers = rows[0].map(norm);
  const find = names => headers.findIndex(header => names.includes(header));
  const columns = {
    name: find(['name', 'buyer name', 'customer name', 'contact name']),
    phone: find(['phone', 'mobile', 'mobile number', 'phone number', 'contact number']),
    email: find(['email', 'email id', 'e mail', 'buyer email']),
    property: find(['property', 'property name', 'listing', 'listing title', 'project', 'project name']),
    listingId: find(['listing id', 'property id', 'ad id', 'advertisement id']),
    responseId: find(['response id', 'lead id', 'query id', 'enquiry id']),
    message: find(['message', 'enquiry', 'query', 'comments']),
    createdAt: find(['created at', 'date', 'response date', 'enquiry date', 'received at'])
  };
  if (columns.phone < 0) throw new Error('Could not find a phone/mobile column in the CSV header.');
  return rows.slice(1).map(values => Object.fromEntries(Object.entries(columns).map(([key, index]) => [key, index < 0 ? '' : (values[index] || '')])));
}
function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function sourceName(value) {
  const source = String(value || 'Direct').trim().slice(0, 60);
  const known = { instagram: 'Instagram', google: 'Google', website: 'Website', direct: 'Direct', '99acres': '99acres', magicbricks: 'MagicBricks' };
  return known[source.toLowerCase()] || source;
}
function dashboardData(store) {
  const today = startOfDay(new Date());
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const leadsToday = (store.leads || []).filter(l => !l.archivedAt && new Date(l.createdAt) >= today).length;
  const visitsToday = store.traffic.filter(t => t.event === 'landing_view' && new Date(t.createdAt) >= today).length;
  const monthClosed = store.leads.filter(l => l.stage === 'Deal closed' && new Date(l.closedAt || l.createdAt) >= monthStart).length;
  const sources = new Map();
  for (const event of store.traffic) {
    const key = sourceName(event.source);
    if (!sources.has(key)) sources.set(key, { source: key, visits: 0, enquiries: 0 });
    if (event.event === 'landing_view') sources.get(key).visits++;
    if (event.event === 'lead_submitted') sources.get(key).enquiries++;
  }
  for (const lead of (store.leads || []).filter(item => !item.archivedAt)) {
    const key = sourceName(lead.source);
    if (!sources.has(key)) sources.set(key, { source: key, visits: 0, enquiries: 0 });
    if (!store.traffic.some(t => t.event === 'lead_submitted' && t.leadId === lead.id)) sources.get(key).enquiries++;
  }
  const leads = (store.leads || []).filter(lead => !lead.archivedAt);
  const followupsDue = leads.filter(lead => lead.followUpAt && new Date(lead.followUpAt) <= new Date() && lead.stage !== 'Deal closed').length;
  const activities = leads.flatMap(lead => {
    const items = (lead.activities || []).map(item => ({ ...item, leadName: lead.name }));
    for (const note of lead.notes || []) items.push({ id: note.id, type: 'note', text: `Note added: ${note.text}`, createdAt: note.createdAt, leadName: lead.name });
    if (!items.length) items.push({ id: `created-${lead.id}`, type: 'created', text: `New lead from ${lead.source}`, createdAt: lead.createdAt, leadName: lead.name });
    return items;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);
  return { refreshedAt: new Date().toISOString(), leadsToday, visitsToday, monthClosed, followupsDue, activities, properties: (store.properties || []).filter(item => !item.archivedAt), sources: [...sources.values()].sort((a, b) => b.enquiries - a.enquiries), leads: [...leads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) };
}

function csvCell(value) { return `"${String(value ?? '').replace(/"/g, '""')}"`; }
function leadMatches(lead, params) {
  const q = String(params.get('q') || '').toLowerCase();
  if (q && !`${lead.name} ${lead.phone} ${lead.email || ''} ${lead.source} ${lead.campaign || ''} ${lead.area || ''} ${lead.assignedTo || ''} ${lead.budget || ''}`.toLowerCase().includes(q)) return false;
  if (params.get('stage') && lead.stage !== params.get('stage')) return false;
  if (params.get('source') && lead.source !== params.get('source')) return false;
  if (params.get('owner') && lead.assignedTo !== params.get('owner')) return false;
  if (params.get('followup') === 'due' && !(lead.followUpAt && new Date(lead.followUpAt) <= new Date() && lead.stage !== 'Deal closed')) return false;
  if (params.get('followup') === 'scheduled' && !(lead.followUpAt && lead.stage !== 'Deal closed')) return false;
  return true;
}
function ingestPortalLead(store, portal, row) {
  let digits = String(row.phone || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return 'skipped';
  const phone = '+91' + digits;
  const responseId = String(row.responseId || '').slice(0, 120);
  if (responseId && (store.leads || []).some(lead => (lead.portalInterests || []).some(item => item.portal === portal && item.responseId === responseId))) return 'skipped';
  const stamp = Date.parse(row.createdAt) ? new Date(row.createdAt).toISOString() : new Date().toISOString();
  const listingId = String(row.listingId || '').slice(0, 100);
  const mappedProperty = (store.properties || []).find(item => item.portal === portal && item.portalListingId === listingId && !item.archivedAt);
  const property = String(row.property || mappedProperty?.title || '').slice(0, 180);
  const interest = { id: randomUUID(), portal, responseId, listingId, property, propertyId: mappedProperty?.id || '', message: String(row.message || '').slice(0, 1000), receivedAt: stamp };
  let lead = (store.leads || []).find(item => !item.archivedAt && String(item.phone || '').replace(/\D/g, '').slice(-10) === digits);
  if (lead) {
    lead.portalInterests = Array.isArray(lead.portalInterests) ? lead.portalInterests : [];
    const duplicate = lead.portalInterests.some(item => item.portal === portal && (responseId ? item.responseId === responseId : (listingId || property || interest.message) && item.listingId === listingId && item.property === property && item.message === interest.message && (!row.createdAt || item.receivedAt === stamp)));
    if (duplicate) return 'skipped';
    lead.portalInterests.push(interest);
    if (!lead.email && row.email) lead.email = String(row.email).trim().slice(0, 160);
    if ((!lead.name || lead.name === 'Portal enquiry') && row.name) lead.name = String(row.name).trim().slice(0, 100);
    lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
    lead.activities.push({ id: randomUUID(), type: 'portal', text: `New ${portal} response${property ? ` for ${property}` : ''}`, createdAt: new Date().toISOString() });
    lead.updatedAt = new Date().toISOString();
    return 'updated';
  }
  lead = { id: 'LD-' + randomUUID().slice(0, 8).toUpperCase(), name: String(row.name || 'Portal enquiry').trim().slice(0, 100), phone, email: String(row.email || '').trim().slice(0, 160), source: portal, campaign: 'Portal import', createdAt: stamp, stage: 'New', consent: false, portalInterests: [interest], notes: [], activities: [{ id: randomUUID(), type: 'portal', text: `Imported ${portal} response${property ? ` for ${property}` : ''}`, createdAt: new Date().toISOString() }] };
  store.leads.unshift(lead);
  store.traffic.push({ id: randomUUID(), source: portal, campaign: 'Portal import', event: 'lead_submitted', leadId: lead.id, createdAt: stamp });
  return 'imported';
}
function tokenIsValid(expected, actual) {
  const a = Buffer.from(String(expected || ''));
  const b = Buffer.from(String(actual || ''));
  return a.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }); return res.end(); }
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const dashboardUser = process.env.DASHBOARD_USER || '';
    const dashboardPassword = process.env.DASHBOARD_PASSWORD || '';
    if (Boolean(dashboardUser) !== Boolean(dashboardPassword)) return send(res, 503, { error: 'Configure both dashboard username and password.' });
    const isPortalHook = /^\/api\/integrations\/portal-leads\/(99acres|magicbricks)$/i.test(url.pathname);
    const publicPath = url.pathname === '/enquiry' || url.pathname === '/src/style.css' || (url.pathname === '/api/leads' && req.method === 'POST') || isPortalHook;
    if (dashboardUser && dashboardPassword && !publicPath) {
      const auth = String(req.headers.authorization || '');
      const expected = 'Basic ' + Buffer.from(`${dashboardUser}:${dashboardPassword}`).toString('base64');
      if (!tokenIsValid(expected, auth)) {
        res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8', 'WWW-Authenticate': 'Basic realm="EstateFlow CRM", charset="UTF-8"' });
        return res.end('Sign in to EstateFlow.');
      }
    }
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/enquiry')) {
      const store = await readStore();
      if (url.pathname === '/enquiry') {
        const source = sourceName(url.searchParams.get('src') || url.searchParams.get('source') || 'Direct');
        const campaign = String(url.searchParams.get('utm_campaign') || url.searchParams.get('campaign') || '').slice(0, 120);
        store.traffic.push({ id: randomUUID(), source, campaign, event: 'landing_view', createdAt: new Date().toISOString() });
        await saveStore(store);
        const page = renderEnquiryPage({ source, campaign, submitted: url.searchParams.get('submitted') === '1' });
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(page);
      }
      const data = dashboardData(store);
      data.allLeads = data.leads;
      const view = url.searchParams.get('view') || 'Overview';
      const search = String(url.searchParams.get('q') || '').toLowerCase();
      if (search) data.leads = data.leads.filter(l => `${l.name} ${l.phone} ${l.email || ''} ${l.source} ${l.campaign} ${l.area} ${l.assignedTo || ''} ${l.budget || ''}`.toLowerCase().includes(search));
      const stageFilter = url.searchParams.get('stage') || '';
      const sourceFilter = url.searchParams.get('source') || '';
      const followupFilter = url.searchParams.get('followup') || '';
      const ownerFilter = url.searchParams.get('owner') || '';
      if (stageFilter) data.leads = data.leads.filter(l => l.stage === stageFilter);
      if (sourceFilter) data.leads = data.leads.filter(l => l.source === sourceFilter);
      if (ownerFilter) data.leads = data.leads.filter(l => l.assignedTo === ownerFilter);
      if (followupFilter === 'due') data.leads = data.leads.filter(l => l.followUpAt && new Date(l.followUpAt) <= new Date() && l.stage !== 'Deal closed');
      if (followupFilter === 'scheduled') data.leads = data.leads.filter(l => l.followUpAt && l.stage !== 'Deal closed');
      if (url.searchParams.has('imported')) data.importResult = { imported: Number(url.searchParams.get('imported')) || 0, updated: Number(url.searchParams.get('updated')) || 0, skipped: Number(url.searchParams.get('skipped')) || 0 };
      data.filters = { stage: stageFilter, source: sourceFilter, followup: followupFilter, owner: ownerFilter, q: url.searchParams.get('q') || '' };
      const page = renderDashboard(data, view);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(page);
    }
    if (req.method === 'GET' && url.pathname === '/import/portal') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(renderPortalImportPage());
    }
    if (req.method === 'GET' && url.pathname === '/src/style.css') {
      const css = await readFile(path.join(here, '..', 'src', 'style.css'));
      res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
      return res.end(css);
    }
    if (req.method === 'GET' && url.pathname === '/api/dashboard') {
      const store = await readStore();
      return send(res, 200, dashboardData(store));
    }
    if (req.method === 'GET' && url.pathname === '/api/leads') {
      const store = await readStore();
      const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
      const limit = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 50));
      const all = (store.leads || []).filter(lead => url.searchParams.get('archived') === 'true' ? Boolean(lead.archivedAt) : !lead.archivedAt).filter(lead => leadMatches(lead, url.searchParams));
      all.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return send(res, 200, { leads: all.slice((page - 1) * limit, page * limit), total: all.length, page, limit });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/api/leads/') && url.pathname !== '/api/leads/export.csv') {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const store = await readStore();
      const lead = (store.leads || []).find(item => item.id === id);
      return lead ? send(res, 200, lead) : send(res, 404, { error: 'Lead not found.' });
    }
    if (req.method === 'GET' && url.pathname === '/api/properties') {
      const store = await readStore();
      return send(res, 200, { properties: (store.properties || []).filter(item => !item.archivedAt) });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/api/properties/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const store = await readStore();
      const property = (store.properties || []).find(item => item.id === id);
      return property ? send(res, 200, property) : send(res, 404, { error: 'Property mapping not found.' });
    }
    if (req.method === 'GET' && url.pathname === '/api/tasks') {
      const store = await readStore();
      const tasks = (store.leads || []).filter(lead => !lead.archivedAt && lead.followUpAt && lead.stage !== 'Deal closed').map(lead => ({ id: `followup-${lead.id}`, leadId: lead.id, leadName: lead.name, assignedTo: lead.assignedTo || '', dueAt: lead.followUpAt, status: new Date(lead.followUpAt) <= new Date() ? 'due' : 'scheduled' })).sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
      const status = url.searchParams.get('status');
      return send(res, 200, { tasks: status ? tasks.filter(task => task.status === status) : tasks });
    }
    if (req.method === 'GET' && url.pathname === '/api/leads/export.csv') {
      const store = await readStore();
      const fields = ['id', 'name', 'phone', 'email', 'source', 'campaign', 'stage', 'assignedTo', 'budget', 'bhk', 'area', 'createdAt', 'followUpAt'];
      const lines = [fields.join(','), ...(store.leads || []).filter(lead => !lead.archivedAt).map(lead => fields.map(field => csvCell(lead[field])).join(','))];
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="estateflow-leads.csv"' });
      return res.end(lines.join('\r\n'));
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/leads/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const store = await readStore();
      const lead = (store.leads || []).find(item => item.id === id);
      if (!lead) return send(res, 404, { error: 'Lead not found.' });
      lead.archivedAt = new Date().toISOString();
      lead.updatedAt = lead.archivedAt;
      await saveStore(store);
      return send(res, 200, { ok: true, lead });
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/properties/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const store = await readStore();
      const property = (store.properties || []).find(item => item.id === id);
      if (!property) return send(res, 404, { error: 'Property mapping not found.' });
      property.archivedAt = new Date().toISOString();
      await saveStore(store);
      return send(res, 200, { ok: true, property });
    }
    if (req.method === 'POST' && url.pathname === '/api/traffic') {
      const body = await readBody(req);
      const store = await readStore();
      store.traffic.push({ id: randomUUID(), source: sourceName(body.source), campaign: String(body.campaign || '').slice(0, 120), event: 'landing_view', createdAt: new Date().toISOString() });
      await saveStore(store);
      return send(res, 201, { ok: true });
    }
    const portalWebhook = url.pathname.match(/^\/api\/integrations\/portal-leads\/(99acres|magicbricks)$/i);
    if (req.method === 'POST' && portalWebhook) {
      const expected = process.env.PORTAL_WEBHOOK_TOKEN || '';
      if (!expected) return send(res, 503, { error: 'Portal webhook is not configured on this server.' });
      const auth = String(req.headers.authorization || '');
      const actual = auth.startsWith('Bearer ') ? auth.slice(7) : String(req.headers['x-portal-token'] || '');
      if (!tokenIsValid(expected, actual)) return send(res, 401, { error: 'Invalid portal webhook token.' });
      const body = await readBody(req);
      const portal = sourceName(portalWebhook[1]);
      const rows = Array.isArray(body.leads) ? body.leads : [body];
      const store = await readStore();
      const counts = { imported: 0, updated: 0, skipped: 0 };
      for (const row of rows) counts[ingestPortalLead(store, portal, row || {})]++;
      await saveStore(store);
      return send(res, 200, { ok: true, ...counts });
    }
    if (req.method === 'POST' && url.pathname === '/api/portal-import') {
      const body = await readBody(req);
      const portal = sourceName(body.source || '99acres');
      if (!['99acres', 'MagicBricks'].includes(portal)) return send(res, 400, { error: 'Choose 99acres or MagicBricks as the portal.' });
      let rows;
      try { rows = parseCsv(body.csv); }
      catch (error) { return send(res, 400, { error: error.message }); }
      const store = await readStore();
      let imported = 0, updated = 0, skipped = 0;
      for (const row of rows) {
        const result = ingestPortalLead(store, portal, row);
        if (result === 'imported') imported++;
        else if (result === 'updated') updated++;
        else skipped++;
      }
      await saveStore(store);
      if ((req.headers.accept || '').includes('text/html')) {
        res.writeHead(303, { Location: `/?view=Enquiries&imported=${imported}&updated=${updated}&skipped=${skipped}` });
        return res.end();
      }
      return send(res, 200, { ok: true, imported, updated, skipped });
    }
    if (req.method === 'POST' && url.pathname === '/api/properties') {
      const body = await readBody(req);
      const portal = sourceName(body.portal || '99acres');
      if (!['99acres', 'MagicBricks'].includes(portal)) return send(res, 400, { error: 'Choose 99acres or MagicBricks.' });
      const portalListingId = String(body.portalListingId || '').trim().slice(0, 100);
      if (!portalListingId) return send(res, 400, { error: 'Enter the portal listing ID.' });
      const store = await readStore();
      let property = store.properties.find(item => item.portal === portal && item.portalListingId.toLowerCase() === portalListingId.toLowerCase());
      if (body.archive === 'yes') {
        if (!property) return send(res, 404, { error: 'Property mapping not found.' });
        property.archivedAt = new Date().toISOString();
        await saveStore(store);
        if ((req.headers.accept || '').includes('text/html')) { res.writeHead(303, { Location: '/?view=Properties' }); return res.end(); }
        return send(res, 200, { ok: true, property });
      }
      if (!property) {
        property = { id: 'PROP-' + randomUUID().slice(0, 8).toUpperCase(), portal, portalListingId, createdAt: new Date().toISOString() };
        store.properties.push(property);
      }
      property.title = String(body.title || '').trim().slice(0, 180);
      property.area = String(body.area || '').trim().slice(0, 100);
      property.updatedAt = new Date().toISOString();
      delete property.archivedAt;
      await saveStore(store);
      if ((req.headers.accept || '').includes('text/html')) {
        res.writeHead(303, { Location: '/?view=Properties' });
        return res.end();
      }
      return send(res, 200, { ok: true, property });
    }
    if (req.method === 'POST' && url.pathname === '/api/leads') {
      const body = await readBody(req);
      const name = String(body.name || '').trim().slice(0, 100);
      let digits = String(body.phone || '').replace(/\D/g, '');
      if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
      if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
      if (!name) return send(res, 400, { error: 'Enter your name.' });
      if (!/^[6-9]\d{9}$/.test(digits)) return send(res, 400, { error: 'Enter a valid 10 digit Indian mobile number.' });
      if (!body.consent) return send(res, 400, { error: 'Please agree to WhatsApp contact to submit this enquiry.' });
      const email = String(body.email || '').trim().slice(0, 160);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'Enter a valid email address.' });
      const store = await readStore();
      const phone = '+91' + digits;
      const existing = store.leads.find(l => !l.archivedAt && String(l.phone).replace(/\D/g, '').slice(-10) === digits);
      const source = sourceName(body.source);
      const campaign = String(body.campaign || '').slice(0, 120);
      let lead;
      if (existing) {
        lead = { ...existing, name, phone, email: email || existing.email || '', source, campaign, budget: body.budget || existing.budget || '', area: body.area || existing.area || '', bhk: body.bhk || existing.bhk || '', updatedAt: new Date().toISOString(), consent: true };
        lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
        lead.activities.push({ id: randomUUID(), type: 'enquiry', text: `New enquiry received via ${source}`, createdAt: lead.updatedAt });
        store.leads = store.leads.map(l => l.id === existing.id ? lead : l);
      } else {
        lead = { id: 'LD-' + randomUUID().slice(0, 8).toUpperCase(), name, phone, email, source, campaign, createdAt: new Date().toISOString(), budget: String(body.budget || '').slice(0, 80), area: String(body.area || '').slice(0, 100), bhk: String(body.bhk || '').slice(0, 20), stage: 'New', consent: true, activities: [{ id: randomUUID(), type: 'created', text: `Lead created from ${source}`, createdAt: new Date().toISOString() }] };
        store.leads.unshift(lead);
      }
      store.traffic.push({ id: randomUUID(), source, campaign, event: 'lead_submitted', leadId: lead.id, createdAt: new Date().toISOString() });
      await saveStore(store);
      if ((req.headers.accept || '').includes('text/html')) {
        res.writeHead(303, { Location: `/enquiry?src=${encodeURIComponent(source)}&utm_campaign=${encodeURIComponent(campaign)}&submitted=1` });
        return res.end();
      }
      return send(res, 201, { ok: true, lead });
    }
    if (['POST', 'PUT', 'PATCH'].includes(req.method) && url.pathname.startsWith('/api/leads/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop());
      const body = await readBody(req);
      const store = await readStore();
      const lead = store.leads.find(l => l.id === id);
      if (!lead) return send(res, 404, { error: 'Lead not found.' });
      if (body.archive === 'yes' || body.archive === true) {
        lead.archivedAt = new Date().toISOString();
        lead.updatedAt = lead.archivedAt;
        await saveStore(store);
        if ((req.headers.accept || '').includes('text/html')) { res.writeHead(303, { Location: '/?view=Enquiries' }); return res.end(); }
        return send(res, 200, { ok: true, lead });
      }
      if (body.restore === 'yes' || body.restore === true) delete lead.archivedAt;
      if (body.stage) {
        if (!['New', 'Visit booked', 'Visit done', 'Deal closed', 'Not now'].includes(String(body.stage))) return send(res, 400, { error: 'Choose a valid lead stage.' });
        const previousStage = lead.stage || 'New';
        lead.stage = String(body.stage).slice(0, 40);
        lead.updatedAt = new Date().toISOString();
        if (lead.stage === 'Deal closed') lead.closedAt = lead.updatedAt;
        if (lead.stage !== 'Deal closed') delete lead.closedAt;
        if (previousStage !== lead.stage) {
          lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
          lead.activities.push({ id: randomUUID(), type: 'stage', text: `Stage changed from ${previousStage} to ${lead.stage}`, createdAt: lead.updatedAt });
        }
      }
      if (Object.hasOwn(body, 'name') || Object.hasOwn(body, 'phone') || Object.hasOwn(body, 'email') || Object.hasOwn(body, 'assignedTo') || Object.hasOwn(body, 'budget') || Object.hasOwn(body, 'area') || Object.hasOwn(body, 'bhk')) {
        const email = String(body.email || '').trim().slice(0, 160);
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'Enter a valid email address.' });
        const name = Object.hasOwn(body, 'name') ? String(body.name || '').trim().slice(0, 100) : lead.name;
        if (!name) return send(res, 400, { error: 'Lead name is required.' });
        let phone = lead.phone;
        if (Object.hasOwn(body, 'phone')) {
          let digits = String(body.phone || '').replace(/\D/g, '');
          if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
          if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
          if (!/^[6-9]\d{9}$/.test(digits)) return send(res, 400, { error: 'Enter a valid 10 digit Indian mobile number.' });
          phone = '+91' + digits;
        }
        const changed = [];
        for (const [field, limit] of [['email', 160], ['assignedTo', 100], ['budget', 80], ['area', 100], ['bhk', 20]]) {
          if (!Object.hasOwn(body, field)) continue;
          const next = String(body[field] || '').trim().slice(0, limit);
          if ((lead[field] || '') !== next) changed.push(field === 'assignedTo' ? 'owner' : field);
          lead[field] = next;
        }
        if (lead.name !== name) changed.push('name');
        if (lead.phone !== phone) changed.push('phone');
        lead.name = name;
        lead.phone = phone;
        if (changed.length) {
          lead.updatedAt = new Date().toISOString();
          lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
          lead.activities.push({ id: randomUUID(), type: 'details', text: `Updated ${changed.join(', ')}`, createdAt: lead.updatedAt });
        }
      }
      if (Object.hasOwn(body, 'followUpAt')) {
        const followUpAt = String(body.followUpAt || '').trim();
        if (followUpAt && Number.isNaN(Date.parse(followUpAt))) return send(res, 400, { error: 'Enter a valid follow-up date.' });
        lead.followUpAt = followUpAt ? new Date(followUpAt).toISOString() : '';
        lead.updatedAt = new Date().toISOString();
        lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
        lead.activities.push({ id: randomUUID(), type: 'followup', text: followUpAt ? `Follow-up scheduled for ${new Date(followUpAt).toLocaleString('en-IN')}` : 'Follow-up cleared', createdAt: lead.updatedAt });
      }
      if (Object.hasOwn(body, 'note')) {
        const note = String(body.note || '').trim().slice(0, 1000);
        if (note) {
          lead.notes = Array.isArray(lead.notes) ? lead.notes : [];
          lead.notes.push({ id: randomUUID(), text: note, createdAt: new Date().toISOString() });
          lead.updatedAt = new Date().toISOString();
          lead.activities = Array.isArray(lead.activities) ? lead.activities : [];
          lead.activities.push({ id: randomUUID(), type: 'note', text: 'Added a note', createdAt: lead.updatedAt });
        }
      }
      await saveStore(store);
      if ((req.headers.accept || '').includes('text/html')) {
        res.writeHead(303, { Location: '/?view=Enquiries' });
        return res.end();
      }
      return send(res, 200, { ok: true, lead });
    }
    send(res, 404, { error: 'Not found.' });
  } catch (err) {
    send(res, 500, { error: err.message || 'Unexpected server error.' });
  }
});

server.listen(port, host, () => console.log(`EstateFlow is running at http://${host}:${port}`));
