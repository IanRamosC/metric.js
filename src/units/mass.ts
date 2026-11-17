// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: gram. `factor` is how many grams one unit is worth. */
export const mass = [
  { symbol: 'ng', name: 'nanogram', plural: 'nanograms', helper: 'nanograms', factor: 1e-9, system: 'metric' },
  { symbol: 'µg', name: 'microgram', plural: 'micrograms', helper: 'micrograms', factor: 1e-6, system: 'metric', best: true, aliases: ['ug', 'μg', 'mcg'] },
  { symbol: 'mg', name: 'milligram', plural: 'milligrams', helper: 'milligrams', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cg', name: 'centigram', plural: 'centigrams', helper: 'centigrams', factor: 0.01, system: 'metric' },
  { symbol: 'dg', name: 'decigram', plural: 'decigrams', helper: 'decigrams', factor: 0.1, system: 'metric' },
  { symbol: 'g', name: 'gram', plural: 'grams', helper: 'grams', factor: 1, system: 'metric', best: true },
  { symbol: 'dag', name: 'decagram', plural: 'decagrams', helper: 'decagrams', factor: 10, system: 'metric' },
  { symbol: 'hg', name: 'hectogram', plural: 'hectograms', helper: 'hectograms', factor: 100, system: 'metric' },
  { symbol: 'kg', name: 'kilogram', plural: 'kilograms', helper: 'kilograms', factor: 1000, system: 'metric', best: true },
  { symbol: 't', name: 'tonne', plural: 'tonnes', helper: 'tonnes', factor: 1e6, system: 'metric', best: true, aliases: ['metric ton'] },
  { symbol: 'oz', name: 'ounce', plural: 'ounces', helper: 'ounces', factor: 28.349523125, system: 'imperial', best: true },
  { symbol: 'lb', name: 'pound', plural: 'pounds', helper: 'pounds', factor: 453.59237, system: 'imperial', best: true, aliases: ['lbs'] },
  { symbol: 'st', name: 'stone', plural: 'stones', helper: 'stones', factor: 6350.29318, system: 'imperial' },
  { symbol: 'long-ton', name: 'long ton', plural: 'long tons', helper: 'longTons', factor: 1016046.9088, system: 'imperial' },
  { symbol: 'short-ton', name: 'short ton', plural: 'short tons', helper: 'shortTons', factor: 907184.74, system: 'us' },
] as const satisfies readonly UnitDef[];
