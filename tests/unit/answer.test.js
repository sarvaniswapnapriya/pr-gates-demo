const test = require('node:test');
const assert = require('node:assert');
const { answer } = require('../../src/answer');

test('matches a FAQ keyword', () => {
  assert.match(answer('Can I get a refund?').text, /14 days/);
});

test('falls back when nothing matches', () => {
  assert.match(answer('tell me a joke').text, /don't know/);
});

test('rejects an empty question', () => {
  assert.strictEqual(answer('').ok, false);
});
