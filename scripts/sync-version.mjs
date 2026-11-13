// Runs from the npm "version" lifecycle: copy package.json's version into src/version.ts.
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
writeFileSync(new URL('../src/version.ts', import.meta.url), `export const VERSION = '${version}';\n`);
console.log(`src/version.ts -> ${version}`);
