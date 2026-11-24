/**
 * 1.x names that were misspelled. They keep working in 2.x, print one
 * deprecation warning each, and will be removed in 3.0.
 */
export const LEGACY_HELPERS = {
  lightyears: 'lightYears',
  feets: 'feet',
  squareFoots: 'squareFeet',
  footsPerSecond: 'feetPerSecond',
  longtons: 'longTons',
  knot: 'knots',
} as const;

export const LEGACY_TO_METHODS = {
  toLightyears: 'toLightYears',
  toMillimimeters: 'toMillimeters',
  toMillimigrams: 'toMilligrams',
  toFeets: 'toFeet',
  toSquareFoots: 'toSquareFeet',
  toFootsPerSecond: 'toFeetPerSecond',
  toMetersPerSeconds: 'toMetersPerSecond',
  toKnot: 'toKnots',
  toLongtons: 'toLongTons',
} as const;

const warned = new Set<string>();

export const warnOnce = (old: string, replacement: string): void => {
  if (warned.has(old)) return;
  warned.add(old);
  const { console } = globalThis as { console?: { warn(message: string): void } };
  console?.warn(`metricjs: "${old}" is deprecated, use "${replacement}". It will be removed in 3.0.`);
};
