import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'movira-db.json');
const PORT = Number(process.env.PORT || 4100);

function readDb() {
  try {
    if (fs.existsSync(DB_PATH)) {
      return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    }
  } catch {
    // ignore parse errors
  }
  return { users: [], progress: [], community_posts: [] };
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  const url = req.url || '/';
  if (req.method === 'GET' && url === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'movira-backend', port: PORT });
    return;
  }

  const tableMatch = url.match(/^\/api\/(users|progress|community_posts)$/);
  if (tableMatch) {
    const table = tableMatch[1];
    const db = readDb();

    if (req.method === 'GET') {
      sendJson(res, 200, { ok: true, items: db[table] || [] });
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
      });
      req.on('end', () => {
        try {
          const item = JSON.parse(body);
          const list = Array.isArray(db[table]) ? db[table] : [];
          const idx = list.findIndex((x) => x.id === item.id);
          if (idx >= 0) list[idx] = item;
          else list.push(item);
          db[table] = list;
          writeDb(db);
          sendJson(res, 200, { ok: true, item });
        } catch {
          sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
        }
      });
      return;
    }
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Movira Backend API & JSON DB running on http://localhost:${PORT}`);
});
