import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import metric, { version } from '../dist/index.mjs';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

test('exposes the package version', () => {
  assert.equal(version, pkg.version);
  assert.equal(metric.version, version);
});

test('require() returns the same object as the ESM default export', () => {
  assert.equal(require('../dist/index.cjs'), metric);
});

test('the browser build defines window.metric', () => {
  const context = { window: {} };
  context.self = context.window;
  vm.runInNewContext(readFileSync(new URL('../dist/metric.min.js', import.meta.url), 'utf8'), context.window);
  assert.equal(context.window.metric.version, pkg.version);
});

test('has no runtime dependencies', () => {
  assert.equal(pkg.dependencies, undefined);
});

test('deprecated 1.x names are marked @deprecated in the declarations', () => {
  const types = readFileSync(new URL('../dist/index.d.mts', import.meta.url), 'utf8');
  for (const name of ['feets', 'lightyears', 'knot', 'toMillimimeters', 'toMetersPerSeconds']) {
    assert.match(types, new RegExp(`@deprecated[^\\n]*\\n\\s*${name}\\(`), name);
  }
});
