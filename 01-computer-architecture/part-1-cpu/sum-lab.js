// Run with node sum-lab.js. The local HTTP server lives only for this experiment.
const http = require('node:http');
const assert = require('node:assert/strict');
const { fork } = require('node:child_process');
const { once } = require('node:events');

function sumWithLoop(n) {
  let result = 0;
  for (let i = 1; i <= n; i++) result += i;
  return result;
}

function sumWithFormula(n) {
  return n * (n + 1) / 2;
}

function serve() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const n = Number(url.searchParams.get('n'));
    const action = url.pathname === '/sum/loop' ? sumWithLoop :
      url.pathname === '/sum/formula' ? sumWithFormula : null;
    if (!action || !url.searchParams.has('n') || !Number.isInteger(n) || n < 0 || n > 100000000) {
      return res.writeHead(400).end();
    }
    res.end(String(action(n)));
  });
  server.listen(0, '127.0.0.1', () => process.send(server.address().port));
  process.on('message', () => process.send(process.cpuUsage()));
  process.on('disconnect', () => server.close());
}

async function benchmark() {
  const child = fork(__filename, ['server']);
  const agent = new http.Agent({ keepAlive: true, maxSockets: 1 });
  try {
    const [port] = await once(child, 'message');
    async function cpu() {
      child.send('snapshot');
      const [usage] = await once(child, 'message');
      return usage.user + usage.system;
    }
    async function request(method) {
      const path = '/sum/' + method + '?n=100000000';
      const req = http.get({ host: '127.0.0.1', port, path, agent });
      const [res] = await once(req, 'response');
      let body = '';
      for await (const chunk of res) body += chunk;
      assert.equal(res.statusCode, 200);
      assert.equal(body, '5000000050000000');
    }
    for (const method of ['loop', 'formula']) {
      for (let i = 0; i < 5; i++) await request(method);
      const before = await cpu();
      let count = 0;
      const start = performance.now();
      do {
        await request(method);
        count++;
      } while (performance.now() - start < 2000);
      const elapsed = performance.now() - start;
      const used = await cpu() - before;
      console.log({ method, count, msPerRequest: elapsed / count,
        serverCpuMsPerRequest: used / 1000 / count, rps: count * 1000 / elapsed });
    }
  } finally {
    agent.destroy();
    if (child.connected) child.disconnect();
  }
}

if (process.argv[2] === 'server') serve();
else benchmark().catch(error => { console.error(error); process.exitCode = 1; });
