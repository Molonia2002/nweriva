# Architecture

## Runtime

```text
Browser
 ├─ Nweriva web workspace (HTML, CSS, browser JavaScript)
 └─ Nweriva Page Guide extension (Manifest V3, user-triggered inspection)
        │ bounded page structure only; no typed field values
        ▼
Node.js HTTP server
 ├─ GET  /api/health
 ├─ POST /api/assistant/message
 └─ POST /api/page/understand
        │
        └─ optional OpenAI-compatible Chat Completions provider
```

The server uses Node's built-in HTTP and file APIs. There are no runtime npm dependencies. Static assets live under `public/`; API routes live in `server/index.mjs`.

## Data flow

1. A user opens the scholarship walkthrough or explicitly opens the Page Guide extension.
2. The walkthrough keeps sample form entries in browser memory. It does not post the application form to the server.
3. Assistant chat requests contain the user's message and a small non-sensitive task context object.
4. The extension reads selected structural information: visible headings, control type/name/required state and a limited set of visible link labels/paths. It deliberately omits typed values, password/file/hidden controls, URL query strings and fragments.
5. The user separately selects **Explain with Nweriva** before the snapshot is sent to `/api/page/understand`.
6. With no AI key, the server returns deterministic demonstration guidance. When configured, it sends the bounded request to the selected model provider.

## Why arbitrary browser actions are excluded

This milestone validates interface understanding and user-guided task planning. Unrestricted browser control would increase prompt-injection, accidental-submission and privacy risks before adequate testing. A future action broker should use a small allowlist, task-scoped permissions, explicit approval for consequential actions and postcondition checks.
