const prompts = require('../ai/prompts.json');

function answer(question) {
  const q = String(question || '').toLowerCase().trim();
  if (!q) return { ok: false, text: 'Please ask a question.' };

  for (const item of prompts.faq) {
    if (item.keywords.some((k) => q.includes(k))) {
      return { ok: true, text: item.answer };
    }
  }
  return { ok: true, text: prompts.fallback };
}

module.exports = { answer };
// gate test
// gate test
