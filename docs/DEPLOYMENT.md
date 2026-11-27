# Deployment checklist — HostNali / portal.suntechglobal.co.ke

This is a proposed deployment plan, not confirmation that the current HostNali plan supports this runtime. Confirm that the account supports Node.js 20+ and a persistent Node application process before cutover.

## 1. Stage first

- Use a staging hostname such as `nweriva-staging.suntechglobal.co.ke` or a HostNali preview URL.
- Do not modify `portal.suntechglobal.co.ke` yet.
- Confirm the Node.js application feature supports Node 20+ and can start `server/index.mjs`.
- Upload the repository files to the app root, excluding local `.env` and development artifacts.
- Configure the startup command as `npm start` or `node server/index.mjs`.
- Use the port assigned by the hosting panel; the app listens on `0.0.0.0` by default.

## 2. Environment variables

Set these in the hosting control panel, never in GitHub:

- `NODE_ENV=production`
- `HOST=0.0.0.0`
- `PORT` — the port assigned by the host
- `AI_API_KEY` — optional, only after selecting an AI provider and budget
- `AI_BASE_URL` and `AI_MODEL` — optional provider configuration
- `EXTENSION_ID` — optional, after the extension ID is known

Never put the real API key in frontend JavaScript or a public `.env` file.

## 3. Staging acceptance checks

- `GET /api/health` returns HTTP 200 over HTTPS.
- Home page, stylesheet, scripts and SVG assets load without mixed-content errors.
- Demo validates required fields, supports review/edit and produces a local receipt only.
- Assistant works in demo mode without an AI key; AI mode works only after a key is configured.
- Page Guide calls the page-understanding API only after explicit user action.
- Test keyboard-only navigation, magnification and actual screen readers. Automated checks are not accessibility certification.
- Check logs do not contain API keys, applicant form values or private page contents.

## 4. Portal cutover

1. Record the current `portal` DNS record and any virtual-host/proxy configuration.
2. Back up the current TableTalk deployment and keep a rollback snapshot.
3. Confirm the root domain and email DNS records remain unchanged. Do not alter MX, SPF, DKIM or DMARC as part of a portal-only migration.
4. Verify Nweriva on staging, valid HTTPS and a configured custom domain in HostNali.
5. Only after acceptance, change the `portal` subdomain target or virtual-host mapping to Nweriva. Do not change the root `suntechglobal.co.ke` A record merely to move the portal subdomain.
6. Test the exact DSN URL, HTTPS redirects, all assets, task flow and extension connection.
7. Retain TableTalk until the replacement has passed acceptance and the rollback window has closed.

## 5. Rollback

If Nweriva fails acceptance, restore the previously recorded `portal` subdomain target or virtual host and verify TableTalk. Do not delete the old deployment until Nweriva is stable and the rollback window is closed.
