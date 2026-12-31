import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { applyMeta, insertPage } from './page-html.mjs';

test('dollar signs in page text stay as written', async () => {
  const template = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const text = "From $10 or $200, $& $' $1";
  const route = { path: '/x', title: text, description: text, jsonLd: { name: text } };
  const html = insertPage(applyMeta(template, route, 'https://example.com'), `<p>${text}</p>`, '');

  const escaped = text.replace(/&/g, () => '&amp;');
  assert.ok(html.includes(`<title>${escaped}</title>`));
  assert.equal(html.split(`content="${escaped}"`).length - 1, 5);
  assert.ok(html.includes(JSON.stringify(text)));
  assert.ok(html.includes(`<div id="root"><p>${text}</p></div>`));
  assert.ok(html.includes('<link rel="canonical" href="https://example.com/x"'));
});
