import { execFile } from 'node:child_process';

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { maxBuffer: 10 * 1024 * 1024, ...opts }, (err, stdout, stderr) => {
      if (err) {
        const msg = (stderr || stdout || err.message || String(err)).trim();
        reject(new Error(msg));
        return;
      }
      resolve({ stdout: String(stdout || ''), stderr: String(stderr || '') });
    });
  });
}

export async function sendToOpenClaw({ text, sessionId = 'stock-analyzer' }) {
  // Use the OpenClaw Gateway + its stored OAuth creds (openai-codex/gpt-5.2).
  // Do NOT pass OPENAI_API_KEY; we’re intentionally avoiding OpenAI API keys.
  const args = [
    'agent',
    '--session-id',
    sessionId,
    '--channel',
    'webchat',
    '--message',
    text,
    '--json',
    '--timeout',
    '120',
  ];

  const { stdout } = await run('openclaw', args);

  let parsed;
  try {
    parsed = JSON.parse(stdout);
  } catch {
    parsed = { raw: stdout };
  }

  return parsed;
}
