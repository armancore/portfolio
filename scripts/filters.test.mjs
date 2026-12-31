import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nextFilters } from '../src/lib/filters.ts';

test('quick taps add up, a second tap removes, and clearing touches one row only', () => {
  let search = '';
  const tap = (key, value) => (search = `?${nextFilters(search, key, value)}`);

  tap('stack', 'React');
  tap('stack', 'Next.js');
  assert.equal(tap('type', 'API'), '?stack=React&stack=Next.js&type=API');
  assert.equal(tap('stack', 'React'), '?type=API&stack=Next.js');
  assert.equal(tap('stack'), '?type=API');
});
