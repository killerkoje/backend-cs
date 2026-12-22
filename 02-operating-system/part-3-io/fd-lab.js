// node fd-lab.js (macOS/Linux with lsof). Each server exits after its trial.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { fork, spawnSync } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');

function serve(file) {
  const server = http.createServer((req, res) => {
    if (!['/safe', '/leak'].includes(req.url)) return res.writeHead(404).end();
    const fd = fs.openSync(file, 'r');
    try {
      res.end('success');
    } finally {
      if (req.url === '/safe') fs.closeSync(fd);
    }
  });
  server.listen(0, '127.0.0.1', () => process.send(server.address().port));
  process.on('message', () => {
    global.gc();
    process.send('collected');
  });
  process.on('disconnect', () => server.close());
}

function measure(pid, file) {
  const result = spawnSync('lsof', ['-nP', '-a', '-p', String(pid), '-Ff', file], {encoding:'utf8'});
  if (result.error) throw result.error;
  if (result.status === 1 && !result.stdout && !result.stderr) return 0;
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.split('\n').filter(line => /^f\d+/.test(line)).length;
}

async function trial(route, file) {
  const child = fork(__filename, [file], { execArgv: ['--expose-gc'] });
  const agent = new http.Agent({keepAlive:true, maxSockets:1});
  try {
    const [port] = await once(child, 'message');
    const before = measure(child.pid, file);
    let socket;
    for (let i = 0; i < 1000; i++) {
      const req = http.get({host:'127.0.0.1', port, path:route, agent});
      const [res] = await once(req, 'response');
      assert.equal(res.statusCode, 200);
      socket ??= res.socket;
      assert.ok(socket === res.socket);
      res.resume();
      await once(res,'end');
    }
    const after = measure(child.pid, file);
    child.send('gc');
    await once(child, 'message');
    const afterGC = measure(child.pid, file);
    console.log(route, {before, after, afterGC});
    const expected = route === '/safe' ? 0 : 1000;
    assert.deepEqual([before, after, afterGC], [0, expected, expected]);
  } finally {
    agent.destroy();
    if (child.exitCode === null && !child.signalCode) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
  }
}

async function run() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fd-lab-'));
  try {
    const file = path.join(dir, 'data.txt');
    fs.writeFileSync(file, 'test');
    for (const route of ['/leak','/safe']) await trial(route, file);
  } finally {
    fs.rmSync(dir, {recursive:true, force:true});
  }
}

if (process.send) serve(process.argv[2]);
else run().catch(err => {console.error(err); process.exitCode = 1;});
