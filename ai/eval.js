// Stand-in for a real eval tool (DeepEval, Promptfoo, Ragas).
// Runs every dataset question through the bot and fails the build if the pass rate drops.
const { answer } = require('../src/answer');
const dataset = require('./eval-dataset.json');

const THRESHOLD = 0.9;

let passed = 0;
for (const row of dataset) {
  const { text } = answer(row.question);
  const ok = text.includes(row.mustInclude);
  if (ok) passed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${row.question}`);
}

const rate = passed / dataset.length;
console.log(`\nPass rate: ${(rate * 100).toFixed(0)}% (threshold ${THRESHOLD * 100}%)`);
process.exit(rate >= THRESHOLD ? 0 : 1);
