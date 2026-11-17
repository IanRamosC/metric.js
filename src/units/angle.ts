// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: radian. `factor` is how many radians one unit is worth. */
export const angle = [
  { symbol: 'rad', name: 'radian', plural: 'radians', helper: 'radians', factor: 1, system: 'other' },
  { symbol: 'deg', name: 'degree', plural: 'degrees', helper: 'degrees', factor: Math.PI / 180, system: 'other', aliases: ['°'] },
  { symbol: 'grad', name: 'gradian', plural: 'gradians', helper: 'gradians', factor: Math.PI / 200, system: 'other', aliases: ['gon'] },
  { symbol: 'turn', name: 'turn', plural: 'turns', helper: 'turns', factor: 2 * Math.PI, system: 'other', aliases: ['rev'] },
  { symbol: 'arcmin', name: 'arcminute', plural: 'arcminutes', helper: 'arcminutes', factor: Math.PI / 10800, system: 'other', aliases: ['′'] },
  { symbol: 'arcsec', name: 'arcsecond', plural: 'arcseconds', helper: 'arcseconds', factor: Math.PI / 648000, system: 'other', aliases: ['″'] },
] as const satisfies readonly UnitDef[];
