const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../../src/server');

function start() {
  return new Promise((resolve) => {
    const server = createServer().listen(0, () => resolve(server));
  });
}

test('GET /health', async () => {
  const server = await start();
  const res = await fetch(`http://localhost:${server.address().port}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
  server.close();
});

test('GET /answer returns 400 without a question', async () => {
  const server = await start();
  const res = await fetch(`http://localhost:${server.address().port}/answer`);
  assert.strictEqual(res.status, 400);
  server.close();
});
