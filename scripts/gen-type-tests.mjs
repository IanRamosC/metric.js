// @ts-check
// Generates test/types/consistency.generated.ts from the built library, so the
// type-level unit data is checked against what the runtime actually accepts.
import metric, { units, dimensions } from '../dist/index.mjs';
import { writeFileSync } from 'node:fs';
const L = [`import metric, { convert, type DimensionOf, type Helper, type ToMethods } from "metricjs";`,
`type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;`,
`const ok = <T extends true>() => {};`];
const seen = new Set(); let n = 0;
const british = (k) => k.replace('meter', 'metre').replace('liter', 'litre');
for (const u of units()) for (const key of [u.symbol, ...u.aliases, u.name, u.plural, british(u.name), british(u.plural)]) {
  if (seen.has(key)) continue; seen.add(key); n++;
  if (metric.describe(key)?.symbol !== u.symbol) throw new Error(`runtime mismatch ${key}`);
  L.push(`ok<Equal<DimensionOf<${JSON.stringify(key)}>, ${JSON.stringify(u.dimension)}>>();`);
}
const api = ['convert', 'parse', 'units', 'dimensions', 'describe', 'isUnit', 'MetricError'];
const helpers = Object.keys(metric).filter((k) => typeof metric[k] === 'function' && !api.includes(k)).sort();
L.push(`ok<Equal<Helper, ${helpers.map((h) => JSON.stringify(h)).join(' | ')}>>();`);
const legacy = ['toLightyears', 'toMillimimeters', 'toMillimigrams', 'toFeets', 'toSquareFoots', 'toFootsPerSecond', 'toMetersPerSeconds', 'toKnot', 'toLongtons'];
for (const d of dimensions()) {
  const q = metric.convert(1, units(d)[0].symbol); const m = new Set();
  for (let p = Object.getPrototypeOf(q); p && p !== Object.prototype; p = Object.getPrototypeOf(p)) for (const k of Object.getOwnPropertyNames(p)) if (/^to[A-Z]/.test(k) && !['toString', 'toBest'].includes(k) && !legacy.includes(k)) m.add(k);
  L.push(`ok<Equal<keyof ToMethods<${JSON.stringify(d)}>, ${[...m].sort().map((x) => JSON.stringify(x)).join(' | ')}>>();`);
  const other = units(dimensions()[(dimensions().indexOf(d) + 1) % 13])[0].symbol;
  L.push(`convert(1, ${JSON.stringify(units(d)[0].symbol)}).to(${JSON.stringify(units(d).at(-1).symbol)});`);
  L.push(`// @ts-expect-error cross-dimension\nconvert(1, ${JSON.stringify(units(d)[0].symbol)}).to(${JSON.stringify(other)});`);
}
writeFileSync(new URL('../test/types/consistency.generated.ts', import.meta.url), L.join('\n') + '\n');
console.log(`type consistency tests: ${n} unit spellings, ${helpers.length} helpers`);
