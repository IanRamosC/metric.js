// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: meter. `factor` is how many meters one unit is worth. */
export const length = [
  { symbol: 'nm', name: 'nanometer', factor: 1e-9, system: 'metric', best: true },
  { symbol: 'µm', name: 'micrometer', factor: 1e-6, system: 'metric', best: true, aliases: ['um', 'μm'] },
  { symbol: 'mm', name: 'millimeter', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cm', name: 'centimeter', factor: 0.01, system: 'metric', best: true },
  { symbol: 'dm', name: 'decimeter', factor: 0.1, system: 'metric' },
  { symbol: 'm', name: 'meter', factor: 1, system: 'metric', best: true, aliases: ['metre'] },
  { symbol: 'dam', name: 'decameter', factor: 10, system: 'metric' },
  { symbol: 'hm', name: 'hectometer', factor: 100, system: 'metric' },
  { symbol: 'km', name: 'kilometer', factor: 1000, system: 'metric', best: true },
  { symbol: 'in', name: 'inch', plural: 'inches', factor: 0.0254, system: 'imperial', best: true },
  { symbol: 'ft', name: 'foot', plural: 'feet', factor: 0.3048, system: 'imperial', best: true },
  { symbol: 'yd', name: 'yard', factor: 0.9144, system: 'imperial' },
  { symbol: 'mi', name: 'mile', factor: 1609.344, system: 'imperial', best: true },
  { symbol: 'nmi', name: 'nautical mile', factor: 1852, system: 'other' },
  { symbol: 'au', name: 'astronomical unit', factor: 149597870700, system: 'other' },
  { symbol: 'ly', name: 'light-year', helper: 'lightYears', factor: 9460730472580800, system: 'other' },
] as const satisfies readonly UnitDef[];
