// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: meter. `factor` is how many meters one unit is worth. */
export const length = [
  { symbol: 'nm', name: 'nanometer', plural: 'nanometers', helper: 'nanometers', factor: 1e-9, system: 'metric', best: true },
  { symbol: 'µm', name: 'micrometer', plural: 'micrometers', helper: 'micrometers', factor: 1e-6, system: 'metric', best: true, aliases: ['um', 'μm'] },
  { symbol: 'mm', name: 'millimeter', plural: 'millimeters', helper: 'millimeters', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cm', name: 'centimeter', plural: 'centimeters', helper: 'centimeters', factor: 0.01, system: 'metric', best: true },
  { symbol: 'dm', name: 'decimeter', plural: 'decimeters', helper: 'decimeters', factor: 0.1, system: 'metric' },
  { symbol: 'm', name: 'meter', plural: 'meters', helper: 'meters', factor: 1, system: 'metric', best: true, aliases: ['metre'] },
  { symbol: 'dam', name: 'decameter', plural: 'decameters', helper: 'decameters', factor: 10, system: 'metric' },
  { symbol: 'hm', name: 'hectometer', plural: 'hectometers', helper: 'hectometers', factor: 100, system: 'metric' },
  { symbol: 'km', name: 'kilometer', plural: 'kilometers', helper: 'kilometers', factor: 1000, system: 'metric', best: true },
  { symbol: 'in', name: 'inch', plural: 'inches', helper: 'inches', factor: 0.0254, system: 'imperial', best: true },
  { symbol: 'ft', name: 'foot', plural: 'feet', helper: 'feet', factor: 0.3048, system: 'imperial', best: true },
  { symbol: 'yd', name: 'yard', plural: 'yards', helper: 'yards', factor: 0.9144, system: 'imperial' },
  { symbol: 'mi', name: 'mile', plural: 'miles', helper: 'miles', factor: 1609.344, system: 'imperial', best: true },
  { symbol: 'nmi', name: 'nautical mile', plural: 'nautical miles', helper: 'nauticalMiles', factor: 1852, system: 'other' },
  { symbol: 'au', name: 'astronomical unit', plural: 'astronomical units', helper: 'astronomicalUnits', factor: 149597870700, system: 'other' },
  { symbol: 'ly', name: 'light-year', plural: 'light-years', helper: 'lightYears', factor: 9460730472580800, system: 'other' },
] as const satisfies readonly UnitDef[];
