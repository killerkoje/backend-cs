// Run each case in a fresh V8 heap. Forced GC is for this experiment only.
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const count = 1_000_000;

function run(mode) {
  const users = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    const user = { id: i, name: 'user' + i };
    if (mode === 'A') users.push(user);
    else total += user.id;
  }
  return mode === 'A' ? users : total;
}

function measure(mode) {
  global.gc();
  const start = process.memoryUsage().heapUsed;
  const result = run(mode);
  const end = process.memoryUsage().heapUsed;
  global.gc();
  const cleaned = process.memoryUsage().heapUsed;
  // Read the retained result after collection to keep it reachable.
  const sum = mode === 'A' ? result.reduce((s, user) => s + user.id, 0) : result;
  if (mode === 'A') assert.equal(result.length, count);
  assert.equal(sum, count * (count - 1) / 2);
  const mb = bytes => (bytes / 1e6).toFixed(2);
  console.log(mode, mb(start), mb(end), mb(cleaned), mb(cleaned - start));
}

if (['A', 'B'].includes(process.argv[2])) measure(process.argv[2]);
else {
  console.log('Case Start_MB End_MB AfterGC_MB RetainedDelta_MB');
  for (const mode of ['A', 'B']) {
    execFileSync(process.execPath, ['--expose-gc', __filename, mode], { stdio: 'inherit' });
  }
}
