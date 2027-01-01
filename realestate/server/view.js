import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const h = React.createElement;
const colors = ['#725cf0', '#16a47c', '#f0a543', '#2d96d4', '#e67483'];
const initials = name => String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
const safeDate = value => new Date(value).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit' });
const localDateTime = value => { const date = new Date(value); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

function badge(source, i = 0) { return h('span', { className: 'source-badge' }, h('i', { style: { background: colors[i % colors.length] } }), source); }
function leadTable(leads, compact = false) {
  const rows = leads.flatMap((lead, i) => [h('tr', { key: lead.id },
    h('td', null, h('div', { className: 'lead-person' }, h('div', { className: `table-avatar av-${i % 5}` }, initials(lead.name)), h('div', null, h('strong', null, lead.name), h('span', null, lead.phone)))),
    h('td', null, badge(lead.source, i)),
    h('td', null, h('strong', { className: 'looking-main' }, [lead.bhk, lead.area].filter(Boolean).join(' / ') || 'Property enquiry'), h('span', { className: 'looking-sub' }, [lead.budget || 'Budget not shared', lead.assignedTo ? `Agent: ${lead.assignedTo}` : ''].filter(Boolean).join(' · '))),
    h('td', { className: 'date-cell' }, safeDate(lead.createdAt)),
    h('td', null, h('form', { action: `/api/leads/${encodeURIComponent(lead.id)}`, method: 'post', className: 'inline-stage' }, h('select', { name: 'stage', className: `stage-select stage-${String(lead.stage).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, defaultValue: lead.stage, 'aria-label': `Stage for ${lead.name}` }, ...['New', 'Visit booked', 'Visit done', 'Deal closed', 'Not now'].map(stage => h('option', { key: stage, value: stage }, stage))), h('button', { className: 'stage-save' }, 'Save'))),
    h('td', null, h('details', { className: 'lead-details' }, h('summary', null, lead.followUpAt && new Date(lead.followUpAt) <= new Date() && lead.stage !== 'Deal closed' ? 'Due now' : lead.followUpAt ? 'Scheduled' : 'Follow-up'), h('div', { className: 'lead-detail-card' },
      h('form', { action: `/api/leads/${encodeURIComponent(lead.id)}`, method: 'post', className: 'followup-form' }, h('label', null, 'Follow-up date and time'), h('input', { type: 'datetime-local', name: 'followUpAt', defaultValue: lead.followUpAt ? localDateTime(lead.followUpAt) : '' }), h('button', { className: 'outline-btn' }, 'Save date'), lead.followUpAt ? h('span', { className: 'followup-date' }, `Scheduled ${safeDate(lead.followUpAt)}`) : h('span', { className: 'followup-date' }, 'No follow-up scheduled')),
      h('form', { action: `/api/leads/${encodeURIComponent(lead.id)}`, method: 'post', className: 'crm-contact-form' }, h('strong', null, 'Contact and deal profile'), h('label', null, 'Name', h('input', { name: 'name', required: true, defaultValue: lead.name || '' })), h('label', null, 'Phone', h('input', { name: 'phone', defaultValue: lead.phone || '' })), h('label', null, 'Email', h('input', { type: 'email', name: 'email', defaultValue: lead.email || '', placeholder: 'buyer@example.com' })), h('label', null, 'Assigned agent', h('input', { name: 'assignedTo', defaultValue: lead.assignedTo || '', placeholder: 'Agent name' })), h('div', { className: 'crm-two-col' }, h('label', null, 'Budget', h('input', { name: 'budget', defaultValue: lead.budget || '' })), h('label', null, 'BHK', h('input', { name: 'bhk', defaultValue: lead.bhk || '' }))), h('label', null, 'Preferred area', h('input', { name: 'area', defaultValue: lead.area || '' })), h('button', { className: 'outline-btn' }, 'Save profile')),
      h('div', { className: 'portal-interests' }, ...(lead.portalInterests || []).map(item => h('article', { key: item.id }, h('strong', null, `${item.portal}${item.listingId ? ` ? Listing ${item.listingId}` : ''}`), item.property ? h('span', null, item.property) : null, item.message ? h('p', null, item.message) : null, h('time', null, `Response received ${safeDate(item.receivedAt)}`)))),
      h('div', { className: 'crm-timeline' }, h('strong', null, 'Activity history'), ...[...(lead.activities || []), ...(lead.notes || []).map(note => ({ id: note.id, type: 'note', text: `Note: ${note.text}`, createdAt: note.createdAt }))].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8).map(item => h('p', { key: item.id }, h('span', null, item.text), h('time', null, safeDate(item.createdAt)))), !(lead.activities || []).length && !(lead.notes || []).length ? h('small', null, 'Changes and notes will appear here.') : null),
      h('div', { className: 'notes-list' }, ...(lead.notes || []).slice().reverse().map(note => h('p', { key: note.id }, h('span', null, note.text), h('time', null, safeDate(note.createdAt)))), (lead.notes || []).length ? null : h('p', { className: 'no-notes' }, 'No notes yet.')),
      h('form', { action: `/api/leads/${encodeURIComponent(lead.id)}`, method: 'post', className: 'note-form' }, h('label', null, 'Add a note'), h('textarea', { name: 'note', maxLength: 1000, required: true, placeholder: 'Call outcome, buyer preferences, next steps…' }), h('button', { className: 'primary-btn' }, 'Save note')), h('form', { action: `/api/leads/${encodeURIComponent(lead.id)}`, method: 'post', className: 'archive-form' }, h('input', { type: 'hidden', name: 'archive', value: 'yes' }), h('button', null, 'Archive lead'))))))
  ]);
  const table = h('table', { className: 'lead-table' },
    h('thead', null, h('tr', null, ...['LEAD', 'SOURCE', 'LOOKING FOR', 'RECEIVED', 'STAGE', 'FOLLOW-UP'].map(x => h('th', { key: x }, x)))),
    h('tbody', null, ...rows));
  return h('div', { className: 'table-scroll' }, table, leads.length ? null : h('div', { className: 'empty-state' }, 'No enquiries yet. Share your tagged enquiry links to start collecting leads.'));
}

function shell(title, content) {
  return '<!doctype html>' + renderToStaticMarkup(h('html', { lang: 'en' },
    h('head', null, h('meta', { charSet: 'utf-8' }), h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }), h('meta', { name: 'theme-color', content: '#f7f8fa' }), h('title', null, title), h('link', { rel: 'stylesheet', href: '/src/style.css' })),
    h('body', null, h('div', { id: 'root' }, content))));
}

export function renderDashboard(data, view = 'Overview') {
  const totalVisits = data.sources.reduce((s, x) => s + x.visits, 0);
  const totalLeads = data.sources.reduce((s, x) => s + x.enquiries, 0);
  const conversion = totalVisits ? (100 * totalLeads / totalVisits).toFixed(1) : '0.0';
  const max = Math.max(...data.sources.map(x => x.enquiries), 1);
  const nav = [['Overview', '▦'], ['Enquiries', '♙'], ['Lead sources', '◉'], ['Properties', '⌂']];
  const viewName = view === 'sources' ? 'Lead sources' : view;
  const activeView = nav.some(n => n[0] === viewName) ? viewName : 'Overview';
  const side = h('aside', { className: 'sidebar' },
    h('div', { className: 'brand' }, h('div', { className: 'brand-mark' }, 'E'), h('div', null, h('strong', null, 'estateflow'), h('small', null, 'REAL ESTATE CRM'))),
    h('div', { className: 'workspace-label' }, 'WORKSPACE'),
    h('div', { className: 'workspace-switch' }, h('span', { className: 'workspace-avatar' }, 'DH'), h('span', null, h('strong', null, 'Demo Homes'), h('small', null, 'Pune, Maharashtra')), h('span', { className: 'chevron' }, '⌄')),
    h('div', { className: 'nav-label' }, 'MENU'),
    h('nav', null, ...nav.map(([label, icon]) => h('a', { key: label, className: `nav-item ${activeView === label ? 'active' : ''}`, href: `/?view=${encodeURIComponent(label)}` }, h('span', { className: 'nav-symbol' }, icon), h('span', null, label), label === 'Enquiries' ? h('b', null, data.leads.length) : null))),
    h('div', { className: 'sidebar-bottom' }, h('div', { className: 'help-card' }, h('div', { className: 'help-icon' }, '✳'), h('strong', null, 'Need a hand?'), h('p', null, 'Your leads from every channel, all in one place.'), h('a', { href: '/?view=Lead%20sources' }, 'Explore sources ↗')), h('div', { className: 'profile' }, h('div', { className: 'profile-avatar' }, 'AS'), h('span', null, h('strong', null, 'Arjun Shah'), h('small', null, 'Workspace owner')))));
  const topbar = h('header', { className: 'topbar' }, h('div', { className: 'breadcrumb' }, h('span', null, 'Workspace'), h('b', null, '/'), h('strong', null, activeView)), h('div', { className: 'top-actions' }, h('form', { className: 'search-box', action: '/', method: 'get' }, h('input', { name: 'q', placeholder: 'Search leads, email, agent…', defaultValue: (data.filters || {}).q || '' }), h('input', { type: 'hidden', name: 'view', value: activeView })), h('span', { className: 'top-avatar' }, 'AS')));
  let page;
  if (activeView === 'Lead sources') page = sourcesPage(data);
  else if (activeView === 'Enquiries') page = enquiriesPage(data);
  else if (activeView === 'Properties') page = propertiesPage(data);
  else page = overview(data, totalVisits, conversion, max);
  const heading = h('div', { className: 'page-heading' }, h('div', null, h('div', { className: 'eyebrow' }, new Date().toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).toUpperCase()), h('h1', null, activeView === 'Overview' ? 'Good morning, Arjun' : activeView), h('p', null, activeView === 'Overview' ? 'Here’s what’s happening with your leads today.' : 'Track buyer enquiries and see where they came from.')), h('a', { className: 'primary-btn', href: '/enquiry?src=website' }, '＋ Add enquiry'));
  const footer = h('footer', { className: 'page-footer' }, h('span', null, h('i', { className: 'local-dot' }), 'Local workspace · changes save on this computer'), h('span', null, 'Last synced just now · ', h('a', { href: `/?view=${encodeURIComponent(activeView)}` }, 'Refresh data ↻')));
  return shell('EstateFlow | Lead Dashboard', h('div', { className: 'app-shell' }, side, h('main', { className: 'main-area' }, topbar, h('div', { className: 'page-content' }, heading, page, footer))));
}

function overview(data, totalVisits, conversion, max) {
  const stats = [['Active leads', data.leads.length, 'All open CRM records', 'violet'], ['Tracked visits', totalVisits, 'Tagged landing page visits', 'green'], ['Follow-ups due', data.followupsDue || 0, 'Need attention now', 'amber'], ['Deals closed', data.monthClosed, 'Closed this month', 'blue']];
  const metrics = h('section', { className: 'stat-grid' }, ...stats.map(([title, value, meta, tone]) => h('article', { className: 'stat-card', key: title }, h('div', { className: 'stat-top' }, title, h('span', { className: `stat-icon ${tone}` }, tone === 'green' ? '?' : tone === 'amber' ? '?' : tone === 'blue' ? '?' : '?')), h('div', { className: 'stat-value' }, value), h('div', { className: 'stat-meta' }, meta))));
  const sourceRows = data.sources.slice(0, 5).map((s, i) => h('div', { className: 'source-row', key: s.source }, h('div', { className: 'source-name' }, h('span', { className: 'source-dot', style: { background: colors[i % colors.length] } }), h('span', null, s.source)), h('div', { className: 'bar-wrap' }, h('span', { className: 'bar', style: { width: `${Math.max(8, s.enquiries / max * 100)}%`, background: colors[i % colors.length] } })), h('b', null, s.enquiries)));
  const recent = (data.activities || []).slice(0, 4).map((item, i) => h('div', { className: 'activity-item', key: item.id }, h('div', { className: `activity-avatar av-${i % 5}` }, initials(item.leadName)), h('div', { className: 'activity-copy' }, h('strong', null, item.leadName), h('span', null, item.text)), h('time', null, safeDate(item.createdAt))));
  return h(React.Fragment, null,
    metrics,
    h('section', { className: 'dashboard-grid' }, h('article', { className: 'panel source-panel' }, h('div', { className: 'panel-heading' }, h('div', null, h('h2', null, 'Enquiries by source'), h('p', null, 'See which channels are bringing leads in.')), h('a', { className: 'text-btn', href: '/?view=Lead%20sources' }, 'All sources ↗')), h('div', { className: 'source-chart' }, ...sourceRows)), h('article', { className: 'panel activity-panel' }, h('div', { className: 'panel-heading' }, h('div', null, h('h2', null, 'Recent activity'), h('p', null, 'Your latest lead updates.')), h('a', { className: 'round-arrow', href: '/?view=Enquiries' }, '↗')), h('div', { className: 'activity-list' }, ...recent), h('a', { className: 'all-activity', href: '/?view=Enquiries' }, 'View all enquiries →'))),
    h('section', { className: 'panel table-panel' }, h('div', { className: 'panel-heading table-heading' }, h('div', null, h('h2', null, 'Latest enquiries'), h('p', null, 'The newest people interested in your properties.')), h('a', { className: 'outline-btn', href: '/?view=Enquiries' }, 'View all enquiries ↗')), leadTable(data.leads.slice(0, 5))),
    h('div', { className: 'tracking-note' }, h('span', { className: 'note-mark' }, 'i'), h('div', null, h('strong', null, 'Clicks vs. enquiries'), h('span', null, 'This dashboard counts landing page visits and submitted enquiries. Ad impressions and clicks remain in Instagram and Google campaign reports.'))));
}

function enquiriesPage(data) {
  const filters = data.filters || {};
  const option = (value, label) => h('option', { value }, label);
  const stages = ['New', 'Visit booked', 'Visit done', 'Deal closed', 'Not now'];
  const pipeline = h('div', { className: 'pipeline-strip' }, ...stages.map(stage => h('a', { key: stage, className: `pipeline-step ${filters.stage === stage ? 'selected' : ''}`, href: `/?view=Enquiries&stage=${encodeURIComponent(stage)}` }, h('span', null, stage), h('strong', null, data.allLeads.filter(lead => lead.stage === stage).length))));
  return h('section', { className: 'panel table-panel leads-page-panel' }, h('div', { className: 'lead-toolbar' }, h('p', null, 'All sources feed this shared inbox. Add follow-up dates and notes from each lead row.'), h('div', { className: 'lead-toolbar-actions' }, h('a', { className: 'outline-btn', href: '/api/leads/export.csv' }, 'Export CSV'), h('a', { className: 'outline-btn', href: '/import/portal' }, 'Import portal leads'), h('a', { className: 'outline-btn', href: '/enquiry?src=website' }, '? Open enquiry form'))),
    data.importResult ? h('div', { className: 'import-result' }, `Portal import complete: ${data.importResult.imported} new, ${data.importResult.updated} existing leads updated, ${data.importResult.skipped} skipped.`) : null,
    pipeline,
    h('form', { className: 'lead-filters', action: '/', method: 'get' }, h('input', { type: 'hidden', name: 'view', value: 'Enquiries' }), h('label', null, 'Stage', h('select', { name: 'stage', defaultValue: filters.stage || '' }, option('', 'All stages'), ...['New', 'Visit booked', 'Visit done', 'Deal closed', 'Not now'].map(x => option(x, x)))), h('label', null, 'Source', h('select', { name: 'source', defaultValue: filters.source || '' }, option('', 'All sources'), ...[...new Set(data.allLeads.map(x => x.source))].sort().map(x => option(x, x)))), h('label', null, 'Agent', h('select', { name: 'owner', defaultValue: filters.owner || '' }, option('', 'All agents'), ...[...new Set(data.allLeads.map(x => x.assignedTo).filter(Boolean))].sort().map(x => option(x, x)))), h('label', null, 'Follow-up', h('select', { name: 'followup', defaultValue: filters.followup || '' }, option('', 'Any follow-up'), option('due', 'Due now'), option('scheduled', 'Scheduled'))), h('button', { className: 'outline-btn' }, 'Apply filters'), h('a', { className: 'clear-filters', href: '/?view=Enquiries' }, 'Clear')),
    leadTable(data.leads));
}

function propertiesPage(data) {
  const properties = data.properties || [];
  const headers = ['PROPERTY DETAILS', 'PORTAL', 'PORTAL LISTING ID', 'ACTIONS'].map(x => h('th', { key: x }, x));
  const rows = properties.map(item => h('tr', { key: item.id },
    h('td', null, h('form', { action: '/api/properties', method: 'post', className: 'property-edit-form' },
      h('input', { type: 'hidden', name: 'portal', value: item.portal }),
      h('input', { type: 'hidden', name: 'portalListingId', value: item.portalListingId }),
      h('input', { name: 'title', defaultValue: item.title || '', placeholder: 'Property name' }),
      h('input', { name: 'area', defaultValue: item.area || '', placeholder: 'Area / locality' }),
      h('button', { className: 'stage-save' }, 'Save details'))),
    h('td', null, badge(item.portal)),
    h('td', null, h('code', { className: 'portal-id' }, item.portalListingId)), h('td', null, h('form', { action: '/api/properties', method: 'post', className: 'archive-form' }, h('input', { type: 'hidden', name: 'portal', value: item.portal }), h('input', { type: 'hidden', name: 'portalListingId', value: item.portalListingId }), h('input', { type: 'hidden', name: 'archive', value: 'yes' }), h('button', null, 'Archive')))));
  const table = h('div', { className: 'table-scroll' }, h('table', { className: 'lead-table' },
    h('thead', null, h('tr', null, ...headers)), h('tbody', null, ...rows)));
  const addForm = h('form', { action: '/api/properties', method: 'post', className: 'property-add-form' },
    h('select', { name: 'portal', defaultValue: '99acres', 'aria-label': 'Portal' }, h('option', { value: '99acres' }, '99acres'), h('option', { value: 'MagicBricks' }, 'MagicBricks')),
    h('input', { name: 'portalListingId', required: true, placeholder: 'Portal listing ID' }),
    h('input', { name: 'title', placeholder: 'Property name' }),
    h('input', { name: 'area', placeholder: 'Area / locality' }),
    h('button', { className: 'outline-btn' }, 'Add listing'));
  return h('section', { className: 'panel table-panel leads-page-panel' },
    h('div', { className: 'panel-heading table-heading' }, h('div', null,
      h('h2', null, 'Portal listings'), h('p', null, 'Saved listing IDs connect portal responses to the property they asked about.'))),
    addForm, table, properties.length ? null : h('div', { className: 'empty-state' }, 'No portal listings mapped yet.'));
}

function sourcesPage(data) {
  const visits = data.sources.reduce((sum, s) => sum + s.visits, 0);
  const leads = data.sources.reduce((sum, s) => sum + s.enquiries, 0);
  const summary = h('section', { className: 'source-summary' },
    ...[['Tracked page visits', visits], ['Captured enquiries', leads], ['Visit-to-enquiry rate', `${visits ? (100 * leads / visits).toFixed(1) : '0.0'}%`]]
      .map(([label, value]) => h('div', { className: 'panel', key: label }, h('span', null, label), h('strong', null, value))));
  const rows = data.sources.map((s, i) => h('tr', { key: s.source },
    h('td', null, badge(s.source, i)), h('td', null, s.visits), h('td', null, s.enquiries),
    h('td', null, `${s.visits ? (100 * s.enquiries / s.visits).toFixed(1) : '0.0'}%`),
    h('td', null, h('a', { className: 'source-url', href: `/enquiry?src=${encodeURIComponent(s.source.toLowerCase())}` }, `/enquiry?src=${s.source.toLowerCase()}`))));
  const table = h('section', { className: 'panel table-panel' },
    h('div', { className: 'panel-heading' }, h('div', null, h('h2', null, 'Channel performance'), h('p', null, 'Visits are page loads; enquiries are completed forms.'))),
    h('div', { className: 'table-scroll' }, h('table', { className: 'lead-table' },
      h('thead', null, h('tr', null, ...['CHANNEL', 'PAGE VISITS', 'ENQUIRIES', 'CONVERSION', 'TAGGED LINK'].map(x => h('th', { key: x }, x)))),
      h('tbody', null, ...rows))));
  const note = h('div', { className: 'tracking-note' }, h('span', { className: 'note-mark' }, 'i'),
    h('div', null, h('strong', null, 'Share a unique tagged link for each platform.'),
      h('span', null, 'Add &utm_campaign=your_campaign to separate campaigns. Actual ad clicks and impressions stay in the Meta and Google campaign reports.')));
  return h(React.Fragment, null, summary, table, note);
}

export function renderPortalImportPage() {
  const script = `document.getElementById('portal-csv-file').addEventListener('change', async event => { const file = event.target.files[0]; if (!file) return; document.getElementById('portal-csv').value = await file.text(); document.getElementById('portal-file-name').textContent = file.name; });`;
  return shell('EstateFlow | Import portal responses', h('div', { className: 'public-page' }, h('a', { className: 'public-brand', href: '/?view=Enquiries' }, h('div', { className: 'brand-mark' }, 'E'), h('strong', null, 'estateflow')), h('section', { className: 'panel portal-import-card' }, h('div', { className: 'eyebrow' }, 'PORTAL LEAD IMPORT'), h('h1', null, 'Import buyer responses'), h('p', null, 'Upload a CSV exported from your portal account. EstateFlow matches phone numbers, keeps the property/listing details, and skips repeated rows.'), h('form', { action: '/api/portal-import', method: 'post' }, h('label', null, 'Portal', h('select', { name: 'source', defaultValue: '99acres' }, h('option', { value: '99acres' }, '99acres'), h('option', { value: 'MagicBricks' }, 'MagicBricks'))), h('label', null, 'Choose CSV file', h('input', { id: 'portal-csv-file', type: 'file', accept: '.csv,text/csv' }), h('span', { id: 'portal-file-name', className: 'portal-file-name' }, 'Or paste CSV rows below.')), h('label', null, 'CSV data', h('textarea', { id: 'portal-csv', name: 'csv', required: true, placeholder: 'Name,Phone,Email,Property,Listing ID,Message,Created At\nAarav Sharma,9876543210,aarav@example.com,Baner 2 BHK,ABC123,Interested in a visit,2026-12-30' })), h('button', { className: 'primary-btn' }, 'Import responses')), h('div', { className: 'portal-import-note' }, h('strong', null, 'Privacy and contact note'), h('p', null, 'Imported portal leads are marked as not opted in to WhatsApp. Check the portal?s consent details and your contact rules before messaging them. Phone numbers are required to match or create CRM leads.')), h('a', { className: 'clear-filters', href: '/?view=Enquiries' }, 'Back to enquiries')), h('script', { dangerouslySetInnerHTML: { __html: script } })));
}

export function renderEnquiryPage({ source = 'Direct', campaign = '', submitted = false }) {
  return shell('Demo Homes | Property enquiry', h('div', { className: 'public-page' }, h('a', { className: 'public-brand', href: '/' }, h('div', { className: 'brand-mark' }, 'E'), h('strong', null, 'estateflow')), h('div', { className: 'public-card' }, h('div', { className: 'public-kicker' }, h('span'), ' DEMO HOMES · PUNE'), h('h1', null, 'Find a place', h('br'), 'that feels like ', h('em', null, 'home.')), h('p', { className: 'public-intro' }, 'Tell us what you’re looking for. We’ll help you find the right fit.'), submitted ? h('div', { className: 'public-success' }, 'Thanks! Your enquiry is in. Our team will be in touch shortly.') : h('form', { action: '/api/leads', method: 'post' }, h('input', { type: 'hidden', name: 'source', value: source }), h('input', { type: 'hidden', name: 'campaign', value: campaign }), h('label', null, 'Your name', h('input', { required: true, name: 'name', placeholder: 'e.g. Priya Nair' })), h('label', null, 'Email (optional)', h('input', { type: 'email', name: 'email', placeholder: 'you@example.com' })), h('label', null, 'Mobile number', h('input', { required: true, type: 'tel', inputMode: 'tel', name: 'phone', placeholder: '10 digit mobile number' })), h('div', { className: 'public-form-row' }, h('label', null, 'Budget', h('select', { name: 'budget' }, h('option', { value: '' }, 'Select budget'), ...['Under ₹50L', '₹50–70L', '₹70–90L', '₹90L+'].map(x => h('option', { key: x }, x)))), h('label', null, 'Configuration', h('select', { name: 'bhk' }, h('option', { value: '' }, 'Select BHK'), ...['1 BHK', '2 BHK', '3 BHK', '4+ BHK'].map(x => h('option', { key: x }, x))))), h('label', null, 'Preferred area', h('input', { name: 'area', placeholder: 'e.g. Baner, Wakad' })), h('label', { className: 'public-consent' }, h('input', { type: 'checkbox', name: 'consent', value: 'yes', required: true }), h('span', null, 'I agree to be contacted on WhatsApp about my property enquiry.')), h('button', { className: 'public-submit' }, 'Send my enquiry →')), h('div', { className: 'public-safe' }, '⌑ Your details stay private and are only used to respond to your enquiry.')), h('div', { className: 'public-footer' }, 'A better way to find your next home · Pune, Maharashtra')));
}
