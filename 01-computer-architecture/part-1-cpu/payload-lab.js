// node payload-lab.js — local, sequential, fixed request count, no compression.
const http = require('node:http');
const { fork } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');

function products(full) {
  const rows = Array.from({ length: 100 }, (_, id) => {
    const item = { id, name: ('product-' + id).padEnd(62, 'x'), price: 10000 };
    return item;
  });
  rows[99].name += 'x'.repeat(10000 - Buffer.byteLength(JSON.stringify(rows)));
  if (full) {
    const overhead = Buffer.byteLength(',"description":""');
    for (const item of rows) item.description = 'd'.repeat(900 - overhead);
  }
  return rows;
}

function serve(full) {
  const rows = products(full);
  const path = full ? '/full' : '/summary';
  const server = http.createServer((req, res) => {
    if (req.url !== path) return res.writeHead(404).end();
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(rows));
  });
  server.listen(0, '127.0.0.1', () => process.send(server.address().port));
  process.on('message', () => process.send({ cpu: process.cpuUsage(), rss: process.memoryUsage.rss() }));
  process.on('disconnect', () => server.close());
}

async function trial(mode) {
  const child = fork(__filename, [mode]);
  const agent = new http.Agent({ keepAlive: true });
  try {
    const [port] = await once(child, 'message');
    async function snapshot() {
      child.send('stats');
      return (await once(child, 'message'))[0];
    }
    async function request() {
      const req = http.get({ host: '127.0.0.1', port, path: '/' + mode, agent });
      const [res] = await once(req, 'response');
      let bytes = 0;
      for await (const chunk of res) bytes += chunk.length;
      assert.equal(res.statusCode, 200);
      assert.equal(bytes, mode === 'full' ? 100000 : 10000);
      return bytes;
    }
    for (let i = 0; i < 100; i++) await request();
    const start = await snapshot();
    let total = 0;
    for (let i = 0; i < 1000; i++) total += await request();
    const end = await snapshot();
    const cpu = end.cpu.user + end.cpu.system - start.cpu.user - start.cpu.system;
    console.log(mode, { bodyMB: total / 1e6, cpuMs: cpu / 1000, endRssMB: end.rss / 1e6 });
  } finally {
    agent.destroy();
    if (child.connected) child.disconnect();
  }
}

async function main() {
  assert.deepEqual(products(true).map(({ id, name, price }) => ({ id, name, price })), products(false));
  for (const mode of ['full','summary','summary','full','full','summary']) await trial(mode);
}
if (process.argv[2]) serve(process.argv[2] === 'full');
else main().catch(error => { console.error(error); process.exitCode = 1; });
