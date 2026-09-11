const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
if (!process.argv[2]) throw new Error('Supply the compiled custom worker path');
const request = {
  version: 1, algorithm: { type: 'example.grid', columns: 2 },
  nodes: ['a', 'b', 'c'], edges: [], groups: [],
  sizes: { a: [40, 30], b: [40, 30], c: [40, 30] },
  orientation: 0, spacing: 10, runSpacing: 20,
};
const child = spawn(process.execPath,
  [path.join(__dirname, 'worker_host.cjs'), process.argv[2]]);
let output = '', errors = '';
const deadline = setTimeout(() => { child.kill(); }, 30000);
child.stdout.setEncoding('utf8');
child.stderr.setEncoding('utf8');
child.stdout.on('data', chunk => output += chunk);
child.stderr.on('data', chunk => errors += chunk);
child.on('error', error => {
  clearTimeout(deadline); console.error(error); process.exitCode = 1;
});
child.on('close', code => {
  clearTimeout(deadline);
  try {
    assert.equal(code, 0, errors);
    assert.deepEqual(JSON.parse(output).positions,
      { a: [0, 0], b: [50, 0], c: [0, 50] });
    console.log('Custom worker registration and execution passed');
  } catch (error) { console.error(error); process.exitCode = 1; }
});
child.stdin.end(JSON.stringify(request));
