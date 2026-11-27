# Deployment checklist — HostNali / portal.suntechglobal.co.ke

HostNali currently documents Node.js applications through cPanel's Setup Node.js App (CloudLinux/Passenger). This project includes a root `app.js` startup entry point. Confirm the feature is visible in the actual cPanel account and select a supported Node.js version 20+ before cutover.

## 1. Stage first

- Use a staging hostname such as `nweriva-staging.suntechglobal.co.ke` or a HostNali preview URL.
- Do not modify `portal.suntechglobal.co.ke` yet.
- In cPanel, open **Setup Node.js App** and create a staging application.
- Select Node.js 20 or newer, the staging app root and the staging hostname.
- Set the startup file to `app.js`.
- Upload the repository files to the app root, excluding local `.env`, `.git` and development artifacts.
- Run the install step if packages are added later. This first version has no runtime npm dependencies.
- Restart the application from cPanel. Use the port provided by the hosting runtime; the application reads `process.env.PORT` and binds to `0.0.0.0`.

## 2. Environment variables

Set these in the cPanel Node.js application environment variables, never in GitHub:

- `NODE_ENV=production`
- `HOST=0.0.0.0`
- `PORT` — supplied by the host/runtime; do not invent a port if the panel assigns it
- `AI_API_KEY` — optional, only after selecting an AI provider and budget
- `AI_BASE_URL` and `AI_MODEL` — optional provider configuration
- `EXTENSION_ID` — optional, after the browser extension ID is known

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
