// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: gram. `factor` is how many grams one unit is worth. */
export const mass = [
  { symbol: 'ng', name: 'nanogram', factor: 1e-9, system: 'metric' },
  { symbol: 'µg', name: 'microgram', factor: 1e-6, system: 'metric', best: true, aliases: ['ug', 'μg', 'mcg'] },
  { symbol: 'mg', name: 'milligram', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cg', name: 'centigram', factor: 0.01, system: 'metric' },
  { symbol: 'dg', name: 'decigram', factor: 0.1, system: 'metric' },
  { symbol: 'g', name: 'gram', factor: 1, system: 'metric', best: true },
  { symbol: 'dag', name: 'decagram', factor: 10, system: 'metric' },
  { symbol: 'hg', name: 'hectogram', factor: 100, system: 'metric' },
  { symbol: 'kg', name: 'kilogram', factor: 1000, system: 'metric', best: true },
  { symbol: 't', name: 'tonne', factor: 1e6, system: 'metric', best: true, aliases: ['metric ton'] },
  { symbol: 'oz', name: 'ounce', factor: 28.349523125, system: 'imperial', best: true },
  { symbol: 'lb', name: 'pound', factor: 453.59237, system: 'imperial', best: true, aliases: ['lbs'] },
  { symbol: 'st', name: 'stone', factor: 6350.29318, system: 'imperial' },
  { symbol: 'long-ton', name: 'long ton', factor: 1016046.9088, system: 'imperial' },
  { symbol: 'short-ton', name: 'short ton', factor: 907184.74, system: 'us' },
] as const satisfies readonly UnitDef[];
