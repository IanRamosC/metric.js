// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: radian. `factor` is how many radians one unit is worth. */
export const angle = [
  { symbol: 'rad', name: 'radian', factor: 1, system: 'other' },
  { symbol: 'deg', name: 'degree', factor: Math.PI / 180, system: 'other', aliases: ['°'] },
  { symbol: 'grad', name: 'gradian', factor: Math.PI / 200, system: 'other', aliases: ['gon'] },
  { symbol: 'turn', name: 'turn', factor: 2 * Math.PI, system: 'other', aliases: ['rev'] },
  { symbol: 'arcmin', name: 'arcminute', factor: Math.PI / 10800, system: 'other', aliases: ['′'] },
  { symbol: 'arcsec', name: 'arcsecond', factor: Math.PI / 648000, system: 'other', aliases: ['″'] },
] as const satisfies readonly UnitDef[];
