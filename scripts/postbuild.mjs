// Replaces the ESM bundle with a wrapper over the CommonJS build, exporting
// exactly the same names, and copies the browser build to the package root
// so the 1.x CDN path (/npm/metricjs/metric.min.js) keeps working.
import { copyFileSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const esm = await import(new URL('index.mjs', dist).href);
const names = Object.keys(esm).filter((name) => name !== 'default').sort();

writeFileSync(
  new URL('index.mjs', dist),
  `import metric from './index.cjs';\n\n` +
    `export const { ${names.join(', ')} } = metric;\n` +
    `export default metric;\n`,
);
// The package is "type": "module"; dist/metric.min.js is UMD, so mark dist/
// as CommonJS for require('metricjs/metric.min.js'). .mjs/.cjs are unaffected.
writeFileSync(new URL('package.json', dist), '{ "type": "commonjs" }\n');
// index.d.cts can't import types from an .mjs file on TypeScript < 5.3, so
// give it a copy of the declarations in CommonJS format (dist/ is commonjs).
copyFileSync(new URL('index.d.mts', dist), new URL('types.d.ts', dist));
copyFileSync(new URL('metric.min.js', dist), new URL('../metric.min.js', import.meta.url));
console.log(`dist/index.mjs: ESM wrapper exporting ${names.join(', ')}`);
