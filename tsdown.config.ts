import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: 'esm',
    platform: 'neutral',
    target: 'es2020',
    dts: true,
    clean: false,
    hash: false,
    fixedExtension: true,
    copy: [
      { from: 'cjs/index.cjs', to: 'dist' },
      { from: 'cjs/index.d.cts', to: 'dist' },
    ],
  },
  {
    entry: { metric: 'src/browser.ts' },
    format: 'iife',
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
