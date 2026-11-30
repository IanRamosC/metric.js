// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: watt. `factor` is how many watts one unit is worth. */
export const power = [
  { symbol: 'W', name: 'watt', factor: 1, system: 'metric', best: true },
  { symbol: 'kW', name: 'kilowatt', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MW', name: 'megawatt', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GW', name: 'gigawatt', factor: 1e9, system: 'metric', best: true },
  { symbol: 'hp', name: 'horsepower', plural: 'horsepower', factor: 745.6998715822702, system: 'imperial' },
  { symbol: 'PS', name: 'metric horsepower', plural: 'metric horsepower', factor: 735.49875, system: 'other' },
] as const satisfies readonly UnitDef[];
