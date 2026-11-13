// Fails when the gzipped browser bundle exceeds the budget.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const LIMIT = 6144;
const file = new URL('../dist/metric.min.js', import.meta.url);
const size = gzipSync(readFileSync(file), { level: 9 }).length;

console.log(`dist/metric.min.js: ${size} bytes gzipped (limit ${LIMIT})`);
if (size > LIMIT) process.exit(1);
