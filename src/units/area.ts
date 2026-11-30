// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: square meter. `factor` is how many square meters one unit is worth. */
export const area = [
  { symbol: 'mm²', name: 'square millimeter', plural: 'square millimeters', helper: 'squareMillimeters', factor: 1e-6, system: 'metric', best: true, aliases: ['mm2'] },
  { symbol: 'cm²', name: 'square centimeter', plural: 'square centimeters', helper: 'squareCentimeters', factor: 1e-4, system: 'metric', best: true, aliases: ['cm2'] },
  { symbol: 'm²', name: 'square meter', plural: 'square meters', helper: 'squareMeters', factor: 1, system: 'metric', best: true, aliases: ['m2', 'sqm', 'sq m'] },
  { symbol: 'ha', name: 'hectare', plural: 'hectares', helper: 'hectares', factor: 1e4, system: 'metric', best: true },
  { symbol: 'km²', name: 'square kilometer', plural: 'square kilometers', helper: 'squareKilometers', factor: 1e6, system: 'metric', best: true, aliases: ['km2', 'sqkm', 'sq km'] },
  { symbol: 'in²', name: 'square inch', plural: 'square inches', helper: 'squareInches', factor: 0.00064516, system: 'imperial', best: true, aliases: ['in2', 'sqin', 'sq in'] },
  { symbol: 'ft²', name: 'square foot', plural: 'square feet', helper: 'squareFeet', factor: 0.09290304, system: 'imperial', best: true, aliases: ['ft2', 'sqft', 'sq ft'] },
  { symbol: 'yd²', name: 'square yard', plural: 'square yards', helper: 'squareYards', factor: 0.83612736, system: 'imperial', aliases: ['yd2', 'sqyd', 'sq yd'] },
  { symbol: 'ac', name: 'acre', plural: 'acres', helper: 'acres', factor: 4046.8564224, system: 'imperial', best: true },
  { symbol: 'mi²', name: 'square mile', plural: 'square miles', helper: 'squareMiles', factor: 2589988.110336, system: 'imperial', best: true, aliases: ['mi2', 'sqmi', 'sq mi'] },
] as const satisfies readonly UnitDef[];
