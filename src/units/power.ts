// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: watt. `factor` is how many watts one unit is worth. */
export const power = [
  { symbol: 'W', name: 'watt', plural: 'watts', helper: 'watts', factor: 1, system: 'metric', best: true },
  { symbol: 'kW', name: 'kilowatt', plural: 'kilowatts', helper: 'kilowatts', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MW', name: 'megawatt', plural: 'megawatts', helper: 'megawatts', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GW', name: 'gigawatt', plural: 'gigawatts', helper: 'gigawatts', factor: 1e9, system: 'metric', best: true },
  { symbol: 'hp', name: 'horsepower', plural: 'horsepower', helper: 'horsepower', factor: 745.6998715822702, system: 'imperial' },
  { symbol: 'PS', name: 'metric horsepower', plural: 'metric horsepower', helper: 'metricHorsepower', factor: 735.49875, system: 'other' },
] as const satisfies readonly UnitDef[];
