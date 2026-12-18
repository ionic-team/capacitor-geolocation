import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const indexUrl = new URL('../dist/esm/index.js', import.meta.url);
const skip = existsSync(indexUrl) ? false : 'run "npm run build" first';

test('the entry point loads the location button lazily', { skip }, () => {
  const source = readFileSync(indexUrl, 'utf8');

  assert.doesNotMatch(source, /^\s*import\s[^;]*['"]\.\/location-button(\.js)?['"]/m, 'no static import of the button');
  assert.match(source, /import\(['"]\.\/location-button(\.js)?['"]\)/, 'the button is loaded with a dynamic import');
});
