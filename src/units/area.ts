// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: square meter. `factor` is how many square meters one unit is worth. */
export const area = [
  { symbol: 'mm²', name: 'square millimeter', factor: 1e-6, system: 'metric', best: true, aliases: ['mm2'] },
  { symbol: 'cm²', name: 'square centimeter', factor: 1e-4, system: 'metric', best: true, aliases: ['cm2'] },
  { symbol: 'm²', name: 'square meter', factor: 1, system: 'metric', best: true, aliases: ['m2', 'sqm', 'sq m'] },
  { symbol: 'ha', name: 'hectare', factor: 1e4, system: 'metric', best: true },
  { symbol: 'km²', name: 'square kilometer', factor: 1e6, system: 'metric', best: true, aliases: ['km2', 'sqkm', 'sq km'] },
  { symbol: 'in²', name: 'square inch', plural: 'square inches', factor: 0.00064516, system: 'imperial', best: true, aliases: ['in2', 'sqin', 'sq in'] },
  { symbol: 'ft²', name: 'square foot', plural: 'square feet', factor: 0.09290304, system: 'imperial', best: true, aliases: ['ft2', 'sqft', 'sq ft'] },
  { symbol: 'yd²', name: 'square yard', factor: 0.83612736, system: 'imperial', aliases: ['yd2', 'sqyd', 'sq yd'] },
  { symbol: 'ac', name: 'acre', factor: 4046.8564224, system: 'imperial', best: true },
  { symbol: 'mi²', name: 'square mile', factor: 2589988.110336, system: 'imperial', best: true, aliases: ['mi2', 'sqmi', 'sq mi'] },
] as const satisfies readonly UnitDef[];
