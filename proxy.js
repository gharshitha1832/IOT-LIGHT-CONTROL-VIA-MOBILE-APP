import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

// Load .env manually so zero extra dependencies are required
function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.PROXY_PORT || 3001);

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && req.url === '/api/thingspeak/health') {
    res.end(
      JSON.stringify({
        ok: true,
        configured: Boolean(process.env.THINGSPEAK_WRITE_API_KEY),
      })
    );
    return;
  }

  if (req.method === 'POST' && req.url === '/api/thingspeak/update') {
    const apiKey = process.env.THINGSPEAK_WRITE_API_KEY;
    if (!apiKey) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          ok: false,
          error: 'THINGSPEAK_WRITE_API_KEY is not set in .env on the server.',
        })
      );
      return;
    }

    let rawBody = '';
    req.on('data', (chunk) => {
      rawBody += chunk;
    });
    req.on('end', async () => {
      try {
        const body = JSON.parse(rawBody || '{}');
        const params = new URLSearchParams({
          api_key: apiKey,
          field1: String(body.field1 ?? ''),
          field2: String(body.field2 ?? ''),
          field3: String(body.field3 ?? ''),
        });
        const upstream = await fetch(`https://api.thingspeak.com/update?${params.toString()}`);
        const text = await upstream.text();
        const entryId = parseInt(text, 10);
        if (!upstream.ok || !entryId || entryId === 0) {
          res.statusCode = 429;
          res.end(
            JSON.stringify({
              ok: false,
              error:
                entryId === 0
                  ? 'ThingSpeak rejected update (0). Wait 15 seconds between updates.'
                  : `ThingSpeak HTTP ${upstream.status}`,
            })
          );
          return;
        }
        res.end(JSON.stringify({ ok: true, entryId }));
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ ok: false, error: 'Route not found' }));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`ThingSpeak Safe Proxy listening at http://127.0.0.1:${PORT}`);
});
