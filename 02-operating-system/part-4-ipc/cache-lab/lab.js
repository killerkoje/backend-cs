const http = require('node:http');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { setTimeout: wait } = require('node:timers/promises');
const { Client } = require('pg');
const { createClient } = require('redis');

const dir = process.argv[2];
assert.ok(dir?.startsWith('/tmp/cache-lab.'));
const db = new Client({ host: dir, user: 'lab', database: 'postgres', port: 5432 });
const redis = createClient({ socket: { path: dir + '/redis.sock', reconnectStrategy: false } });
redis.on('error', console.error);
const key = 'product:1';
let stats;

async function product(cached) {
  if (cached) {
    await wait(1);
    const value = await redis.get(key);
    if (value !== null) {
      stats.hits++;
      return JSON.parse(value);
    }
    stats.misses++;
  }
  stats.selects++;
  await wait(20);
  const { rows } = await db.query('SELECT id, price FROM products WHERE id = 1');
  if (cached) await redis.set(key, JSON.stringify(rows[0]), { EX: 60 });
  return rows[0];
}

const server = http.createServer(async (req, res) => {
  try {
    const data = await product(req.url === '/cached');
    res.end(JSON.stringify(data));
  } catch (e) {
    console.error(e);
    res.writeHead(500).end();
  }
});

async function run() {
  await db.connect();
  await redis.connect();
  await db.query('CREATE TEMP TABLE products(id int PRIMARY KEY, price int); INSERT INTO products VALUES (1, 10000)');
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const get = async route => {
    const res = await fetch('http://127.0.0.1:' + server.address().port + route);
    assert.equal(res.status, 200);
    return res.json();
  };
  for (const route of ['/direct', '/cached']) {
    stats = { hits: 0, misses: 0, selects: 0 };
    const start = performance.now();
    for (let i = 0; i < 1000; i++) {
      assert.deepEqual(await get(route), {id: 1, price: 10000});
    }
    console.log(route, stats, 'elapsed ms', performance.now() - start);
    assert.deepEqual(Object.values(stats), route === '/direct' ? [0,0,1000] : [999,1,1]);
  }
  const { rows } = await db.query('UPDATE products SET price = 15000 WHERE id = 1 RETURNING id, price');
  const stale = await get('/cached');
  await redis.set(key, JSON.stringify(rows[0]), { EX: 60 });
  const fresh = await get('/cached');
  console.log({db: rows[0].price, beforeRefresh: stale.price, afterRefresh: fresh.price});
  assert.equal(stale.price, 10000);
  assert.equal(fresh.price, 15000);
}

run().catch(err => { console.error(err); process.exitCode = 1; }).finally(async () => {
  server.close();
  if (redis.isOpen) await redis.quit();
  await db.end();
});
