// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: hertz. `factor` is how many hertzs one unit is worth. */
export const frequency = [
  { symbol: 'Hz', name: 'hertz', plural: 'hertz', helper: 'hertz', factor: 1, system: 'metric', best: true },
  { symbol: 'kHz', name: 'kilohertz', plural: 'kilohertz', helper: 'kilohertz', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MHz', name: 'megahertz', plural: 'megahertz', helper: 'megahertz', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GHz', name: 'gigahertz', plural: 'gigahertz', helper: 'gigahertz', factor: 1e9, system: 'metric', best: true },
  { symbol: 'rpm', name: 'revolution per minute', plural: 'revolutions per minute', helper: 'revolutionsPerMinute', factor: 1 / 60, system: 'other' },
] as const satisfies readonly UnitDef[];
