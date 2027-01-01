# EstateFlow local lead dashboard

This is a local React + Node.js app for gathering real estate enquiries from tagged links and showing them together in a dashboard. React renders the pages on the Node server. Enquiries and visit events are stored locally in `data/store.json`.

## Run it

Requirements: Node.js 20 or later.

```powershell
npm install
npm start
```

Open <http://127.0.0.1:4173>. The first run creates an empty local data file. New enquiries are saved there. The configured MyHome portal listing is kept under Properties.

## Pages and links

- Dashboard: <http://127.0.0.1:4173>
- Enquiry form: <http://127.0.0.1:4173/enquiry?src=website>
- Lead sources: <http://127.0.0.1:4173/?view=Lead%20sources>

Use a unique `src` and campaign tag on each platform:

- Instagram: `http://127.0.0.1:4173/enquiry?src=instagram&utm_campaign=baner_homes`
- Google: `http://127.0.0.1:4173/enquiry?src=google&utm_campaign=2bhk_search`
- Website: `http://127.0.0.1:4173/enquiry?src=website`
- Portal: `http://127.0.0.1:4173/enquiry?src=99acres`

The app currently runs on this computer and stores records in `data/store.json`. A local link works only on this computer. Do not expose this server directly to the public internet: public multi-agent use needs login/access controls and shared hosted storage first. Point local test forms to their tagged link. The dashboard counts form page visits and submitted enquiries; portal listing views remain separate.

## Local API

- `GET /api/dashboard` returns totals, source metrics, and leads.
- `GET /api/leads` lists leads with `q`, `stage`, `source`, `owner`, `followup`, `page`, and `limit` filters; `GET /api/leads/:id` returns one record.
- `POST /api/traffic` records a tagged landing-page visit.
- `POST /api/leads` saves or updates a lead by phone number.
- `POST`, `PUT`, or `PATCH /api/leads/:id` updates lead details, stage, notes, assignment, or follow-up; `DELETE /api/leads/:id` archives the lead.
- `GET /api/properties` and `GET /api/properties/:id` read listing mappings; `POST /api/properties` creates or updates one; `DELETE /api/properties/:id` archives one.
- `GET /api/tasks` lists due and scheduled follow-ups; add `?status=due` or `?status=scheduled` to filter.
- `GET /api/leads/export.csv` downloads active CRM leads.
- `POST /api/portal-import` imports portal response CSV data.
- `POST /api/integrations/portal-leads/99acres` and `/magicbricks` accept authenticated portal lead webhook payloads when `PORTAL_WEBHOOK_TOKEN` is configured.

To reset local CRM data, stop the app, delete `data/store.json`, then run `npm start` again. This clears leads and visits and restores the MyHome listing mapping.

## Current boundary

This version provides tagged-link intake, CRM records, portal CSV import, and dashboard views. The automatic email importer is available but must be configured as described below. It does not scrape portal dashboards or directly connect to Meta/Google ad APIs.

## Follow-ups and lead notes

Open **Enquiries** to update a lead's stage, add dated follow-up reminders, and keep call notes. Use the filters to narrow the inbox by stage, source, or follow-ups that are due or scheduled. Follow-ups and notes are saved with the lead in `data/store.json`; they remain available after restarting the app. This local version displays reminders in the dashboard and does not send email or phone notifications.

## CRM lead records

Each lead can store an email address, assigned agent, budget, preferred area, and BHK configuration. Open **Follow-up** on a lead to edit its profile and review a timeline of stage changes, profile edits, follow-up changes, and notes. The public enquiry form accepts an optional email address. Search includes contact and assignment details. Agent assignment is a text field in this local version; shared accounts and role based access are not configured.

## Importing portal responses

On **Enquiries**, choose **Import portal leads** and upload a CSV downloaded from the broker's portal account. The importer accepts headers for name, phone/mobile, email, property/project, listing ID, message, and response date. Phone is required. It matches people by phone, adds portal property interests to an existing lead, and skips duplicate response rows. Imported contacts are marked as not opted in to WhatsApp; review portal consent before messaging. Confirm the portal's available export columns before relying on automated parsing. This import is manual and does not connect to a portal account or sync listing-view counts.

The **Properties** page stores portal listing IDs and lets you edit the property name and area. The 99acres listing `G97001074` is mapped to **MyHome**. CSV responses with that listing ID attach to this property mapping. Leads and properties support archiving, while notes and activity history remain in the local JSON store.

## Automatic 99acres email import

The portal importer can poll a Gmail label every five minutes and POST new responses into EstateFlow. It is automatic after setup; the portal CSV page remains a fallback.

1. In My99acres, confirm response notifications go to the Gmail inbox you will connect. Use a real response email to identify its sender and verify the email includes the phone number.
2. Create a Gmail filter for 99acres response emails and apply the label `portal-leads`.
3. Deploy EstateFlow to an HTTPS host that can be reached from Google Apps Script. Configure `HOST=0.0.0.0`, `DASHBOARD_USER`, `DASHBOARD_PASSWORD`, and a long random `PORTAL_WEBHOOK_TOKEN`. Dashboard pages and APIs use HTTP Basic authentication when the username/password are set. Keep the credentials and webhook token private.
4. In the `portal-importer` Apps Script project, add Script Properties named `ESTATEFLOW_PORTAL_WEBHOOK_URL` (`https://your-domain/api/integrations/portal-leads/99acres`) and `ESTATEFLOW_PORTAL_WEBHOOK_TOKEN` (the same token configured on the EstateFlow server). Authorize Gmail and external requests.
5. Run `installPortalImportTrigger` once. The importer checks labeled email every five minutes, sends each response to EstateFlow, and labels successful messages `portal-done`. Email IDs make retries safe. The first run asks Google to authorize Gmail access and outbound web requests.

This ingests the email feed. SMS and the 99acres dashboard are still manual backups unless the broker account provides an approved integration for them. EstateFlow does not scrape the dashboard or count listing views from email alerts.
