// Execute the shipped browser worker under Node's worker_threads for parity CI.
// Only the browser message transport is adapted; the compiled algorithm is intact.
const { Worker, parentPort, workerData, isMainThread } = require('node:worker_threads');
const path = require('node:path');
if (isMainThread) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => input += chunk);
  process.stdin.on('end', () => {
    const worker = new Worker(__filename, { workerData: process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '../assets/diagram_worker.js') });
    worker.on('message', output => { process.stdout.write(output); worker.terminate(); });
    worker.on('error', error => { console.error(error); process.exitCode = 1; });
    worker.postMessage(input);
  });
} else {
  globalThis.self = globalThis;
  globalThis.postMessage = data => parentPort.postMessage(data);
  parentPort.on('message', data => globalThis.onmessage({data}));
  require(workerData);
}
