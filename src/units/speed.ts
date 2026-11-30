// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: meter per second. `factor` is how many meter per seconds one unit is worth. */
export const speed = [
  { symbol: 'm/s', name: 'meter per second', plural: 'meters per second', factor: 1, system: 'other', aliases: ['mps'] },
  { symbol: 'km/h', name: 'kilometer per hour', plural: 'kilometers per hour', factor: 1 / 3.6, system: 'other', aliases: ['kph', 'kmh'] },
  { symbol: 'mph', name: 'mile per hour', plural: 'miles per hour', factor: 0.44704, system: 'other' },
  { symbol: 'ft/s', name: 'foot per second', plural: 'feet per second', factor: 0.3048, system: 'other', aliases: ['fps'] },
  { symbol: 'kn', name: 'knot', factor: 1852 / 3600, system: 'other', aliases: ['kt'] },
] as const satisfies readonly UnitDef[];
