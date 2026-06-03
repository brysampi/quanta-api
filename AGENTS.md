# Cloudflare Workers

STOP. Your knowledge of Cloudflare Workers APIs and limits may be outdated. Always retrieve current documentation before any Workers, KV, R2, D1, Durable Objects, Queues, Vectorize, AI, or Agents SDK task.

## Docs

- https://developers.cloudflare.com/workers/
- MCP: `https://docs.mcp.cloudflare.com/mcp`

For all limits and quotas, retrieve from the product's `/platform/limits/` page. eg. `/workers/platform/limits`

## Commands

| Command | Purpose |
|---------|---------|
| `npx wrangler dev` | Local development |
| `npx wrangler deploy` | Deploy to Cloudflare |
| `npx wrangler types` | Generate TypeScript types |

Run `wrangler types` after changing bindings in wrangler.jsonc.

## Node.js Compatibility

https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Errors

- **Error 1102** (CPU/Memory exceeded): Retrieve limits from `/workers/platform/limits/`
- **All errors**: https://developers.cloudflare.com/workers/observability/errors/

## Product Docs

Retrieve API references and limits from:
`/kv/` · `/r2/` · `/d1/` · `/durable-objects/` · `/queues/` · `/vectorize/` · `/workers-ai/` · `/agents/`

## Best Practices (conditional)

If the application uses Durable Objects or Workflows, refer to the relevant best practices:

- Durable Objects: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
- Workflows: https://developers.cloudflare.com/workflows/build/rules-of-workflows/

---

# API Project Rules

## Project Goal

Build a scalable, clean, production-ready REST API using:

* Cloudflare Workers
* Hono framework
* TypeScript
* Firebase (Firestore/Auth/Storage)

Architecture:

Client → Cloudflare Worker → Firebase

The API should be lightweight, modular, maintainable, and optimized for Cloudflare Workers.

---

## Required Stack

Use:

* TypeScript
* Hono
* Cloudflare Workers
* Firebase

Avoid unnecessary frameworks and dependencies.

---

## Folder Structure

Always follow this structure:

src/
├── routes/
├── services/
├── middleware/
├── utils/
├── config/
└── index.ts

Rules:

* routes = API endpoints
* services = Firebase/database logic
* middleware = auth, validation, rate limiting, CORS
* utils = helper functions
* config = environment setup

Do not place all logic inside one file.

Keep files modular and organized.

---

## Code Style Rules

Always:

* Use TypeScript only
* Use async/await
* Prefer readable code over clever code
* Keep functions small and modular
* Avoid duplicated logic
* Use clear naming
* Add comments only when necessary

Avoid unnecessary abstraction.

Do not overengineer.

---

## API Standards

Use RESTful conventions.

Examples:

GET /users
GET /users/:id
POST /users
PUT /users/:id
DELETE /users/:id

Always return JSON.

Success format:

{
"success": true,
"data": {}
}

Error format:

{
"success": false,
"message": "Error message"
}

Use proper HTTP status codes.

Validate all request inputs.

---

## Hono Rules

Use Hono router for endpoints.

Keep route handlers minimal.

Move business logic into services.

Bad:

All logic inside routes.

Good:

Route → Service → Firebase

---

## Firebase Rules

Firebase is the primary database.

Rules:

* Keep Firebase logic inside services/
* Never initialize Firebase multiple times
* Use environment variables for secrets
* Keep database access modular

Do not hardcode credentials.

---

## Security Rules

Always:

* Validate request body input
* Handle errors safely
* Use middleware for auth
* Never expose secrets
* Never hardcode API keys
* Use environment variables

---

## Performance Rules

Optimize for Cloudflare Workers.

Prefer:

* Lightweight dependencies
* Edge-compatible packages
* Small bundle size

Avoid unnecessary libraries.

---

## Development Rules

When generating or modifying code:

* Follow the existing structure
* Modify only what is necessary
* Do not rewrite unrelated files
* Explain architectural decisions when relevant
* Prioritize simplicity and maintainability

Avoid overengineering.

Always keep code production-ready.

---

## Goal

Build a professional API that is:

* Free to host
* Fast
* Scalable
* Cleanly structured
* Production ready
