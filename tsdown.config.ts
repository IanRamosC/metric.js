import { defineConfig } from 'tsdown';

// dist/index.cjs is the implementation (module.exports = metric), so it loads
// in every CommonJS runtime, including Jest. dist/index.mjs is a thin ES
// wrapper over it (scripts/postbuild.mjs), so both share one copy and
// `instanceof MetricError` works across them.
export default defineConfig([
  {
    // Builds the ESM bundle only for its declarations (index.d.mts) and the
    // export list; postbuild replaces index.mjs with the wrapper.
    entry: { index: 'src/index.ts' },
    format: 'esm',
    platform: 'neutral',
    target: 'es2020',
    dts: true,
    clean: false,
    hash: false,
    fixedExtension: true,
  },
  {
    entry: { index: 'src/default.ts' },
    format: 'cjs',
    platform: 'neutral',
    target: 'es2020',
    dts: false,
    clean: false,
    hash: false,
    fixedExtension: true,
    outputOptions: { exports: 'default' },
    copy: [{ from: 'cjs/index.d.cts', to: 'dist' }],
  },
  {
    // UMD: a <script> global (window.metric), AMD define(), or require()
    entry: { metric: 'src/default.ts' },
    format: 'umd',
    globalName: 'metric',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    dts: false,
    clean: false,
    hash: false,
    outputOptions: { exports: 'default', entryFileNames: 'metric.min.js' },
  },
]);
