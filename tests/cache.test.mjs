import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VERSION } from '../assets/js/catalog.js';

test('All frontend assets use the current revision', () => {
  const html = readFileSync('index.html', 'utf8');
  const app = readFileSync('assets/js/app.js', 'utf8');
  const build = readFileSync('scripts/build.mjs', 'utf8');

  for (const asset of [
    './assets/icons/favicon.svg',
    './assets/css/styles.css',
    './assets/js/app.js'
  ]) {
    assert.ok(html.includes(`${asset}?v=${VERSION}`),
      `Incorrect asset version: ${asset}`);
  }

  assert.ok(app.includes(`./catalog.js?v=${VERSION}`));
  assert.ok(build.includes(`revision: '${VERSION}'`));
});
