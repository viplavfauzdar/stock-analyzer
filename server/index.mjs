import http from 'node:http';
import { sendToOpenClaw } from './openclawCli.mjs';

const PORT = Number(process.env.PORT || 4010);

function readJson(req) {
  return new Promise((resolve, reject) => {
    let buf = '';
    req.on('data', (c) => (buf += c));
    req.on('end', () => {
      try {
        resolve(buf ? JSON.parse(buf) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  // Simple CORS for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'content-type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const extractTextPayload = (out) => {
    const payloads = out?.result?.payloads;
    if (!Array.isArray(payloads)) return '';
    return payloads.map((p) => p?.text).filter(Boolean).join('\n');
  };

  if (req.url === '/api/ask' && req.method === 'POST') {
    try {
      const body = await readJson(req);
      const text = String(body?.text ?? '').trim();
      if (!text) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Missing text' }));
        return;
      }

      const out = await sendToOpenClaw({ text });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, ...out }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: String(e?.message || e) }));
    }
    return;
  }

  if (req.url === '/api/generate-ai-insights' && req.method === 'POST') {
    try {
      const body = await readJson(req);
      const stockData = body?.stockData;
      const redditSentiment = body?.redditSentiment;

      if (!stockData) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Missing stockData' }));
        return;
      }

      const prompt =
        'You are a market analyst. Using the JSON input below, return ONLY valid JSON (no markdown, no commentary) with keys:' +
        ' recommendation (Strong Buy/Buy/Hold/Sell/Strong Sell),' +
        ' confidenceScore (0-100 number),' +
        ' summary (string),' +
        ' detailedAnalysis (string),' +
        ' keyFactors (array of strings),' +
        ' riskAssessment (string),' +
        ' priceTarget (number or null),' +
        ' insightType (string, set to "openclaw").' +
        '\n\nInput: ' +
        JSON.stringify({ stockData, redditSentiment });

      const out = await sendToOpenClaw({ text: prompt, sessionId: 'stock-analyzer-ai-insights' });
      const text = extractTextPayload(out).trim();
      if (!text) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'OpenClaw returned no text payload' }));
        return;
      }

      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (e) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            ok: false,
            error: 'Failed to parse JSON from OpenClaw response',
            raw: text.slice(0, 5000),
          }),
        );
        return;
      }

      const data = {
        recommendation: parsed.recommendation,
        confidenceScore: Number(parsed.confidenceScore),
        summary: parsed.summary,
        detailedAnalysis: parsed.detailedAnalysis,
        keyFactors: parsed.keyFactors,
        riskAssessment: parsed.riskAssessment,
        priceTarget: parsed.priceTarget ?? null,
        insightType: parsed.insightType ?? 'openclaw',
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ data }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: String(e?.message || e) }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: false, error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`[stock-analyzer] local OpenClaw proxy listening on http://127.0.0.1:${PORT}`);
});
