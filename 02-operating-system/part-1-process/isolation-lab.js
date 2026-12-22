// node isolation-lab.js
const http = require('node:http');
const { fork } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');

let count = 0;
function serve() {
  const server = http.createServer((req, res) => {
    if (req.url !== '/count') return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ pid: process.pid, count: ++count }));
  });
  server.listen(Number(process.argv[3]), '127.0.0.1', () => process.send('ready'));
  process.on('disconnect', () => server.close());
}

const servers = new Map();
async function start(port) {
  const child = fork(__filename, ['server', String(port)]);
  servers.set(port, child);
  const [msg] = await once(child, 'message');
  assert.equal(msg, 'ready');
}

async function stop(port) {
  const child = servers.get(port);
  servers.delete(port);
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill();
  await exited;
}

async function check(port, expected) {
  const res = await fetch('http://127.0.0.1:' + port + '/count', {
    headers: { Connection: 'close' }, signal: AbortSignal.timeout(3000)
  });
  const data = await res.json();
  console.log(port, data);
  assert.deepEqual(data, { pid: servers.get(port).pid, count: expected });
}

async function run() {
  const A = 3000, B = 3001;
  try {
    await start(A);
    await start(B);
    assert.notEqual(servers.get(A).pid, servers.get(B).pid);
    for (const [port, n] of [[A,1],[A,2],[B,1],[A,3],[B,2]]) await check(port, n);
    console.log('Restart A');
    await stop(A);
    await start(A);
    await check(A, 1);
    await check(B, 3);
  } finally {
    await Promise.all([...servers.keys()].map(stop));
  }
}

if (process.argv[2] === 'server') serve();
else run().catch(error => { console.error(error); process.exitCode = 1; });
