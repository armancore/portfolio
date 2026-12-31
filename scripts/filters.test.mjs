import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  logLevel: 'error',
});
after(() => server.close());

const { nextFilters } = await server.ssrLoadModule('/src/lib/filters.ts');

test('quick taps add up, a second tap removes, and clearing touches one row only', () => {
  let search = '';
  const tap = (key, value) => (search = `?${nextFilters(search, key, value)}`);

  tap('stack', 'React');
  tap('stack', 'Next.js');
  assert.equal(tap('type', 'API'), '?stack=React&stack=Next.js&type=API');
  assert.equal(tap('stack', 'React'), '?type=API&stack=Next.js');
  assert.equal(tap('stack'), '?type=API');
});
