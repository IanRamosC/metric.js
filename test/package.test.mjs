import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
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

test('CommonJS works without require(esm), as in Jest', () => {
  const script = "const m = require('./dist/index.cjs'); process.stdout.write(String(m.kilometers(1).toMeters()))";
  const output = execFileSync(process.execPath, ['--no-experimental-require-module', '-e', script], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
  });
  assert.equal(output, '1000');
});

test('ESM named exports are the same functions as the CommonJS ones', async () => {
  const esm = await import('../dist/index.mjs');
  const cjs = require('../dist/index.cjs');
  for (const name of ['convert', 'parse', 'units', 'dimensions', 'describe', 'isUnit', 'MetricError', 'version']) {
    assert.equal(esm[name], cjs[name], name);
  }
  assert.throws(() => cjs.convert(1, 'nope'), esm.MetricError);
});

test('the browser build also works through require() and AMD, like 1.x', () => {
  const umd = require('metricjs/metric.min.js');
  assert.equal(umd.convert(1, 'km').to('m'), 1000);
  let defined;
  const define = (deps, factory) => { defined = factory(); };
  define.amd = true;
  vm.runInNewContext(readFileSync(new URL('../dist/metric.min.js', import.meta.url), 'utf8'), { define });
  assert.equal(defined.meters(1).toCentimeters(), 100);
});
