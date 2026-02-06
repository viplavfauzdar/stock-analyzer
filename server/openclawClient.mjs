import fs from 'node:fs';
import path from 'node:path';

function loadDotEnv(filePath) {
  if (!filePath) return;
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

// Load server-local env (kept out of Vite client)
loadDotEnv(path.resolve(process.cwd(), '.env.server.local'));

const gatewayUrl = process.env.OPENCLAW_GATEWAY_URL || 'ws://127.0.0.1:18789';
const gatewayToken = process.env.OPENCLAW_GATEWAY_TOKEN || '';
const sessionKey = process.env.OPENCLAW_SESSION_KEY || 'stock-analyzer';
const clientModule = process.env.OPENCLAW_CLIENT_MODULE || '/opt/homebrew/lib/node_modules/openclaw/dist/client-Cb1nog5C.js';

if (!gatewayToken) {
  throw new Error('Missing OPENCLAW_GATEWAY_TOKEN. Put it in .env.server.local');
}

// Dynamic import so this repo doesn’t need openclaw as a dependency.
const oc = await import(clientModule);

const GatewayClient = oc.t;          // exported as `GatewayClient as t`
const buildDeviceAuthPayload = oc.Dt; // `buildDeviceAuthPayload as Dt`
const PROTOCOL_VERSION = oc.St;      // `PROTOCOL_VERSION as St`

export async function createOpenClawClient() {
  return new Promise((resolve, reject) => {
    let ready = false;

    const client = new GatewayClient({
      url: gatewayUrl,
      // OAuth for model providers is handled inside OpenClaw; this token is only for the Gateway.
      token: gatewayToken,
      onHelloOk: () => {
        ready = true;
        resolve({ client, sessionKey });
      },
      onConnectError: (err) => {
        if (!ready) reject(err);
      },
    });

    client.start();

    // Some gateways require explicit connect params.
    // GatewayClient will send connect internally, but we can also ensure we have a valid device payload.
    // (This stays local; nothing is exposed to the browser.)
    const connect = async () => {
      const deviceIdentity = client.opts.deviceIdentity;
      const auth = buildDeviceAuthPayload({ token: gatewayToken });
      await client.request('connect', {
        minProtocol: PROTOCOL_VERSION,
        maxProtocol: PROTOCOL_VERSION,
        client: { id: 'stock-analyzer', version: 'dev', platform: process.platform, mode: 'operator' },
        role: 'operator',
        scopes: ['operator.read', 'operator.write'],
        caps: [],
        commands: [],
        permissions: {},
        auth,
        locale: 'en-US',
        userAgent: `stock-analyzer/${process.version}`,
        device: deviceIdentity,
      });
    };

    // Fire and forget; onHelloOk will resolve.
    connect().catch((e) => {
      // If the internal connect already happened, ignore.
      if (!ready) reject(e);
    });
  });
}

export async function sendToOpenClaw({ text }) {
  const { client, sessionKey: sk } = await createOpenClawClient();

  // idempotencyKey should be stable per request
  const idempotencyKey = globalThis.crypto?.randomUUID?.() ?? `k_${Date.now()}_${Math.random().toString(16).slice(2)}`;

  // deliver=false because we just want the model output back to the app.
  const res = await client.request('chat.send', {
    sessionKey: sk,
    message: text,
    deliver: false,
    idempotencyKey,
  });

  // The gateway streams deltas via events; this request returns after completion.
  return { runId: idempotencyKey, result: res };
}
