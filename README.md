# Stock Analyzer Pro

A React + Vite + Supabase app that analyzes a stock symbol using:

- **Market data** (Supabase Edge Function: `fetch-stock-data`)
- **Reddit sentiment** (Supabase Edge Function: `scrape-reddit-sentiment`)
- **AI insights** (LOCAL) via an **OpenClaw proxy** that routes to **openai-codex/gpt-5.2** without needing OpenAI API keys

## Architecture (important)

### What runs in Supabase (cloud)
These are invoked from the frontend via `supabase.functions.invoke(...)`:

- `fetch-stock-data` (uses Alpaca env vars in Supabase)
- `scrape-reddit-sentiment` (calls Reddit search JSON, then does keyword scoring)

### What runs locally (your machine)
AI Insights no longer runs as a Supabase function.

Instead, the frontend calls a local HTTP proxy:

- `POST http://127.0.0.1:4010/api/generate-ai-insights`

That proxy calls OpenClaw via the CLI:

- `openclaw agent --json ...`

So the LLM execution goes:

**Browser → local proxy (4010) → OpenClaw Gateway (local) → openai-codex/gpt-5.2 → back**

This uses OpenClaw’s **stored OAuth** for Codex. No `OPENAI_API_KEY` is required.

## Local development

### Prereqs
- Node + pnpm
- Supabase project set up (for the Edge Functions + DB)
- OpenClaw installed and working locally (so `openclaw agent ...` works)

### Environment
The frontend expects these Vite env vars (do not commit them):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Run (2 terminals)

Terminal A: start the local OpenClaw proxy

```bash
pnpm server
# (runs: node server/index.mjs)
```

Terminal B: start the Vite dev server

```bash
pnpm dev
```

## Local proxy API

### Ask (general)
`POST http://127.0.0.1:4010/api/ask`

Body:

```json
{ "text": "..." }
```

### Generate AI Insights (used by the app)
`POST http://127.0.0.1:4010/api/generate-ai-insights`

Body:

```json
{ "stockData": { "symbol": "AAPL", "currentPrice": 190 }, "redditSentiment": { "summary": { "avgSentimentScore": 0.4 } } }
```

Response:

```json
{
  "data": {
    "recommendation": "Buy",
    "confidenceScore": 72,
    "summary": "...",
    "detailedAnalysis": "...",
    "keyFactors": ["..."],
    "riskAssessment": "...",
    "priceTarget": 201.5,
    "insightType": "openclaw"
  }
}
```

## UI: OpenClawAssistantCard
There is a small UI panel to talk to OpenClaw directly:

- `src/components/OpenClawAssistantCard.tsx`
- Rendered in: `src/components/Dashboard.tsx`

This is separate from the stock analysis pipeline; it’s just a convenient “ask the agent” panel.

## About `.mjs`
The `server/*.mjs` files are **Node ES Modules** (ESM). They use `import ... from ...` syntax.

## What about `server/openclawClient.mjs` and `.env.server.local`?
`server/openclawClient.mjs` was an earlier experiment to talk to the OpenClaw gateway directly using an internal `GatewayClient` bundle path and a gateway token loaded from `.env.server.local`.

It is **not used** in the current working flow.

If you deploy this app, you likely should **not** rely on that internal bundle import approach.

## Deployment notes (AWS/GCP/VPS)
The current production question is: **where will the OpenClaw runtime live?**

- If you want AI Insights to keep using **OpenClaw + codex OAuth**, your server environment must run OpenClaw and have the provider auth configured there.
- If you don’t want to operate OpenClaw in production, switch AI Insights to a standard provider API (OpenAI/Anthropic/etc) using server-side keys.

In other words: the current local proxy approach is excellent for local dev and personal use, but deploying it means you’re deploying an OpenClaw-backed service.

## GitHub hygiene
This repo contains secrets locally (Supabase keys, etc.). See `.gitignore`.

Do not commit:
- any `.env*` files
- `supabase/.env`
- `.env.server.local` (contains gateway token if present)
- `.trash/`
