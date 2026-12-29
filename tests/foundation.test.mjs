import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { MODULES, ROUTES, resolveRoute, getModule, VERSION } from '../assets/js/catalog.js';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const app = await readFile(new URL('../assets/js/app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../assets/css/styles.css', import.meta.url), 'utf8');

test('R0001 public baseline has exactly three unique modules', () => {
  assert.equal(VERSION,'R0003');
  assert.equal(MODULES.length,3);
  assert.equal(new Set(MODULES.map(m => m.id)).size,3);
  for (const m of MODULES) {
    assert.equal(getModule(m.id),m);
    assert.ok(Object.hasOwn(ROUTES,m.id));
    assert.ok(m.capabilities.length && m.prerequisites.length && m.workflow.length);
  }
});
test('valid hash routes resolve and invalid/prototype names fall back', () => {
  for (const route of Object.keys(ROUTES)) assert.equal(resolveRoute('#' + route),route);
  for (const route of ['', '#unknown', '#constructor', '#__proto__', '#<script>', '#toString']) assert.equal(resolveRoute(route),'dashboard');
});
test('every route is reachable through navigation', () => {
  for (const route of Object.keys(ROUTES)) assert.ok(html.includes(`data-route="${route}"`));
});
test('UTF-8 and explicit viewport are declared', () => {
  assert.match(html, /charset="UTF-8"/);
  assert.match(html, /name="viewport"/);
  const arabic = 'العربية';
  assert.equal(Buffer.from(arabic,'utf8').toString('utf8'),arabic);
});
test('frontend references use relative assets for GitHub Pages project paths', async () => {
  const refs = [...html.matchAll(/(?:href|src)="(\.\/assets\/[^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(new Set(refs.map(ref => ref.split('?')[0])), new Set([
    './assets/icons/favicon.svg',
    './assets/css/styles.css',
    './assets/js/app.js',
    './assets/guides/mobile-inventory.html',
    './assets/guides/mobile-dla.html'
  ]));
  assert.ok(app.includes('./assets/guides/mobile-inventory.html'));
  assert.ok(app.includes('./assets/guides/mobile-dla.html'));
  for (const ref of refs) assert.ok((await readFile(new URL('../' + ref.slice(2),import.meta.url))).length > 0);
  assert.doesNotMatch(html, /(?:href|src)="\/assets\//);
});
test('foundation does not request network access or fake credentials / operations', () => {
  assert.match(html,/connect-src 'none'/);
  assert.match(html,/form-action 'none'/);
  assert.doesNotMatch(app,/\b(?:fetch|XMLHttpRequest|WebSocket|eval|localStorage|sessionStorage)\s*\(/);
  assert.doesNotMatch(html,/<input[^>]+type="password"/i);
  assert.match(app,/Local PC operations are disabled/);
});
test('keyboard and responsive navigation are included', () => {
  assert.match(html,/skip-link/);
  assert.match(html,/aria-controls="sidebar"/);
  assert.match(app,/aria-current/);
  assert.match(css,/:focus-visible/);
  assert.match(css,/@media \(max-width: 740px\)/);
});
test('frontend assets contain no vendor binaries or configuration files', async () => {
  for (const folder of ['js','css','icons']) {
    const files = await readdir(new URL('../assets/' + folder + '/',import.meta.url));
    assert.ok(files.every(file => /\.(js|css|svg)$/.test(file)));
  }
});

test('connector download route has pinned ZIP, checksum and explicit local navigation', () => {
  assert.equal(resolveRoute('#local-connector'),'local-connector');
  assert.match(app,/releases\/download\/connector-r0003-a7-hf1\//);
  assert.match(app,/ACSJZ_Local_Connector_R0003_A7_HF1_Windows_x64\.zip/);
  assert.ok(app.includes('${connectorArchive}.sha256'));
  assert.ok(app.includes('http://127.0.0.1:8766/#local-connector'));
  assert.match(app,/public portal does not detect, pair with or control/);
});
