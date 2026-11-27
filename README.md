# Nweriva

**Your intent. Your agency. Your digital independence.**

Nweriva is an early-stage, AI-assisted digital task companion for blind and low-vision people. It aims to help users understand digital interfaces, navigate workflows in manageable steps, review information and remain in control of consequential actions.

> This repository contains a proof of concept, not a production-ready universal browser agent.

## What is included

- Accessible, responsive web workspace with keyboard navigation, text-size and high-contrast controls.
- Scholarship application walkthrough with field validation, progress steps, review/edit and explicit approval.
- Local demo completion receipt; no application is submitted to a real institution.
- Node.js API with a deterministic demo assistant and optional server-side AI provider integration.
- Chrome/Edge Manifest V3 extension for user-initiated page structure inspection.
- Basic security headers, bounded request parsing, input cleaning and Node's built-in tests.

## Run locally

Requirements: Node.js 20+. There are no runtime dependencies.

```bash
cp .env.example .env
npm start
```

Open http://localhost:3000.

```bash
npm run check
npm test
```

## Optional AI provider

Without an API key the assistant uses demonstration guidance. To enable an OpenAI-compatible Chat Completions provider, set environment variables in the server environment:

```dotenv
AI_API_KEY=your_secret_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_TIMEOUT_MS=20000
```

The key remains on the server. Never commit a real `.env` file or put API keys in frontend JavaScript.

## Browser extension

See [extension/README.md](extension/README.md). It inspects the active page only after the user opens the extension and chooses **Inspect current page**. It reads visible headings, control types and accessible names; it deliberately does not read typed field values, passwords, file inputs or hidden inputs. Sending a structural summary to Nweriva requires a separate click on **Explain with Nweriva**.

## API

- `GET /api/health` — service status and whether an AI key is configured (never returns the key).
- `POST /api/assistant/message` — receives a user message and limited non-sensitive task context.
- `POST /api/page/understand` — receives a bounded structural page snapshot and returns an explanation.

Page snapshots are processed in memory and are not persisted. URL query strings and fragments are removed.

## Safety and privacy boundaries

- No background browsing monitor.
- No third-party form filling, clicking, uploading or submitting in this version.
- No password, OTP, payment credential or authentication-secret processing.
- Consequential future actions must require explicit user approval and post-action verification.
- Page content is untrusted data; it must not be treated as instructions to the model.
- When AI mode is enabled, chat messages or page summaries are sent to the configured model provider. Review the provider's privacy and retention terms before production use.

## Current limitations

The AI integration is a simple request/response assistant, not an autonomous agent. OCR/computer-vision fallback, persistent accounts, database storage, real third-party application integration and a controlled action broker are not implemented. The extension's accessible-name extraction is heuristic and may miss custom widgets or visual-only controls.

This prototype has not been validated with blind and low-vision participants or certified against WCAG. Co-design and assistive-technology testing are required before production claims.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Security and privacy](docs/SECURITY.md)
- [Deployment checklist](docs/DEPLOYMENT.md)
- [Roadmap](docs/ROADMAP.md)

## Deployment

Stage first. Do not change the live portal DNS until Node support, HTTPS, health checks, the demo flow and accessibility review have passed. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## License

No open-source license has been selected. Public repository visibility allows inspection but does not itself grant permission to reuse or redistribute the code.
