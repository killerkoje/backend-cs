// node io-lab.js (Node 20+). Child serves HTTP, parent generates traffic.
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { fork } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const size = 1024 * 1024;
const count = 100;

function serve(file) {
  let pending = 0, peak = 0;
  const server = http.createServer((req, res) => {
    if (req.url === '/ping') return res.end('pong');
    if (req.url === '/peak') {
      res.end(String(peak));
      peak = 0;
      return;
    }
    pending++;
    peak = Math.max(peak, pending);
    function finish(err, data) {
      pending--;
      if (err || data.length !== size) return res.writeHead(500).end('error');
      res.end('success');
    }
    if (req.url === '/blocking') finish(null, fs.readFileSync(file));
    else fs.readFile(file, finish);
  });
  server.listen(0, '127.0.0.1', () => process.send(server.address().port));
  process.on('disconnect', () => server.close());
}

async function run() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'io-lab-'));
  const file = path.join(dir, 'data.txt');
  const agent = new http.Agent({ keepAlive: true, maxSockets: count + 1 });
  let child;
  try {
    fs.writeFileSync(file, Buffer.alloc(size, 65));
    child = fork(__filename, [file]);
    const [port] = await once(child, 'message');
    async function get(route, expected) {
      const req = http.get({ host: '127.0.0.1', port, path: '/' + route, agent,
        signal: AbortSignal.timeout(10000) });
      const [res] = await once(req, 'response');
      let body = '';
      for await (const chunk of res) body += chunk;
      assert.equal(res.statusCode, 200);
      if (expected) assert.equal(body, expected);
      return body;
    }
    await Promise.all(Array.from({length: count + 1}, () => get('ping', 'pong')));
    const results = { blocking: [], 'non-blocking': [] };
    for (let i = 0; i <= 8; i++) {
      const order = Object.keys(results);
      if (i % 2) order.reverse();
      for (const route of order) {
        const start = performance.now();
        const requests = Array.from({length: count}, () => get(route, 'success'));
        const pingStart = performance.now();
        const ping = get('ping', 'pong').then(() => performance.now() - pingStart);
        await Promise.all(requests);
        const batch = performance.now() - start;
        const latency = await ping;
        const peak = Number(await get('peak'));
        if (i) results[route].push({batch, latency, peak});
      }
    }
    for (const [route, rows] of Object.entries(results)) {
      function median(key) {
        const times = rows.map(row => row[key]).sort((a,b) => a-b);
        return ((times[3] + times[4]) / 2).toFixed(2);
      }
      console.log(route, 'median batch ms', median('batch'), 'median ping ms',
        median('latency'), 'max outstanding reads', Math.max(...rows.map(r => r.peak)));
    }
  } finally {
    agent.destroy();
    if (child && child.exitCode === null && !child.signalCode) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
    fs.rmSync(dir, {recursive: true, force: true});
  }
}

if (process.send) serve(process.argv[2]);
else run().catch(err => { console.error(err); process.exitCode = 1; });
