# OpenClaw local proxy (OAuth via openai-codex/gpt-5.2)

This folder contains a tiny local HTTP server that lets the app use OpenClaw (and its stored OAuth for Codex) as the LLM backend.

It avoids OpenAI API keys by delegating model execution to:

- `openclaw agent ... --json`

## Run

Terminal A:

```bash
pnpm server
# (runs: node server/index.mjs)
```

Terminal B:

```bash
pnpm dev
```

## Endpoints

### POST /api/ask
`http://127.0.0.1:4010/api/ask`

Body:

```json
{ "text": "..." }
```

### POST /api/generate-ai-insights
`http://127.0.0.1:4010/api/generate-ai-insights`

Body:

```json
{ "stockData": {"symbol":"AAPL"}, "redditSentiment": {"summary": {"avgSentimentScore": 0.4}} }
```

This is what the frontend uses for the “AI Insights” panel.

## Note on `openclawClient.mjs`
There is also a `server/openclawClient.mjs` file which was an earlier experiment to call the OpenClaw gateway protocol directly. It’s not used in the current working path.
