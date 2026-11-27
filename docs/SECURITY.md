# Security and privacy

## Controls in this prototype

- No third-party runtime npm dependencies.
- AI credentials are read from server environment variables and are not bundled into browser JavaScript.
- Request bodies are capped at 48 KiB; input text is length-limited.
- API routes have a basic per-IP in-memory request limit.
- Security headers include a restrictive Content Security Policy, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and a limited `Permissions-Policy`.
- Static paths are resolved under `public/`.
- The extension does not read form values and excludes password, file and hidden input types.
- Page URLs are normalized to origin and pathname, removing query strings and fragments.
- Page snapshots are not written to disk or a database.
- Model instructions tell the assistant to treat webpage text as untrusted and not execute consequential actions.

## Production gaps

This is an early prototype and has not undergone an independent security review. Before production, add durable/distributed rate limiting, request correlation and log policy, dependency scanning when dependencies are introduced, secure deployment configuration, a data-retention policy, and provider-specific privacy review. Add appropriate CSRF and origin controls if authenticated state-changing routes are introduced.

The current rate limiter is process-local and resets on restart. It is not a substitute for edge protection or a distributed limiter.

## Never route through the model

- Passwords and recovery codes
- One-time passwords and authentication tokens
- Payment-card details and payment credentials
- Private keys, API keys and session cookies

## Consent and provider disclosure

The extension runs only after the user opens it and clicks its inspect button. The user separately chooses **Explain with Nweriva** to transmit the structural snapshot. In AI mode, chat messages and/or the page structure are sent to the configured provider; make that disclosure clear and select a provider whose terms meet the product's privacy requirements.
