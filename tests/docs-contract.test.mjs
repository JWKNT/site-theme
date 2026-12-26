import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('public typography guidance retains reading-only Wrenfold Text roles', () => {
  const philosophy = readFileSync(new URL('../PHILOSOPHY.md', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../philosophy.html', import.meta.url), 'utf8');
  for (const text of [philosophy, page]) {
    assert.match(text, /Wrenfold Text for reading content and article headings/);
    assert.match(text, /Reserve sans serif for very small chart labels/);
  }
  assert.doesNotMatch(page, /sans serif for interface and metadata/);
});

test('copyable header markup supplies the named native Home and styled theme pair', () => {
  const contracts = readFileSync(new URL('../docs/COMPONENTS.md', import.meta.url), 'utf8');
  const header = contracts.match(/<header class="site-header site-header--identity">[\s\S]*?<\/header>/)?.[0];
  assert.ok(header, 'the identity contract includes a complete header example');
  assert.match(header, /class="site-utility-pair"/);
  assert.match(header, /class="site-home" href="https:\/\/jehlp\.net\/" aria-label="Home — jehlp.net"/);
  assert.match(header, /<button class="theme-toggle" type="button" data-theme-toggle/);
});

test("documentation mastheads are static and omit current-page navigation", () => {
  for (const filename of ["index.html", "components.html", "philosophy.html"]) {
    const html = readFileSync(new URL(`../${filename}`, import.meta.url), "utf8");
    const header = html.match(/<header class="site-header[\s\S]*?<\/header>/)[0];
    assert.doesNotMatch(header, /<a class="site-title"/);
    assert.doesNotMatch(header, /aria-current="page"/);
    if (filename !== "index.html") assert.match(header, /href="index.html">Design system/);
  }
});

test('each principle has a distinct link and a decorative drawing', () => {
  const html = readFileSync(new URL('../philosophy.html', import.meta.url), 'utf8');
  const headings = [...html.matchAll(/<section id="([^"]+)">\s*<h2><a href="#([^"]+)"><svg class="principle" aria-hidden="true"/g)];
  assert.ok(headings.length > 0);
  assert.equal(headings.length, html.match(/<h2>/g).length);
  assert.equal(new Set(headings.map(m => m[1])).size, headings.length);
  for (const [, id, target] of headings) assert.equal(id, target);
});

test('the reference offers the original SVG for each symbol, once', () => {
  const root = new URL('../', import.meta.url);
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const { assets } = JSON.parse(readFileSync(new URL('v2/marks/manifest.json', root), 'utf8'));
  const files = [...html.matchAll(/href="(v2\/symbols\/[^"]+\.svg)" download/g)].map(match => match[1]);
  assert.deepEqual(files.sort(), assets.map(a => 'v2/symbols/' + a.id + '.svg').sort());
  for (const path of files) assert.match(readFileSync(new URL(path, root), 'utf8'), /<svg /);
});

test('symbol previews use the name, description and 24-unit artwork of each download', () => {
  const root = new URL('../', import.meta.url);
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const items = [...html.matchAll(/<a href="(v2\/symbols\/[^"]+\.svg)" download title="([^"]+)"><img src="([^"]+)"[^>]*><span class="symbol-name">([^<]+)<\/span>/g)];
  assert.equal(items.length, html.split(' download title=').length - 1);
  assert.ok(items.length);
  for (const [, file, description, src, name] of items) {
    assert.equal(file, src, name);
    assert.ok(description.trim() && name.trim());
    assert.match(readFileSync(new URL(file, root), 'utf8'), /viewBox="0 0 24 24"/);
  }
});
