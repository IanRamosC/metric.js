// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: pascal. `factor` is how many pascals one unit is worth. */
export const pressure = [
  { symbol: 'Pa', name: 'pascal', plural: 'pascals', helper: 'pascals', factor: 1, system: 'metric', best: true },
  { symbol: 'hPa', name: 'hectopascal', plural: 'hectopascals', helper: 'hectopascals', factor: 100, system: 'metric' },
  { symbol: 'kPa', name: 'kilopascal', plural: 'kilopascals', helper: 'kilopascals', factor: 1000, system: 'metric', best: true },
  { symbol: 'MPa', name: 'megapascal', plural: 'megapascals', helper: 'megapascals', factor: 1e6, system: 'metric', best: true },
  { symbol: 'bar', name: 'bar', plural: 'bars', helper: 'bars', factor: 1e5, system: 'other' },
  { symbol: 'mbar', name: 'millibar', plural: 'millibars', helper: 'millibars', factor: 100, system: 'other' },
  { symbol: 'atm', name: 'atmosphere', plural: 'atmospheres', helper: 'atmospheres', factor: 101325, system: 'other' },
  { symbol: 'psi', name: 'pound per square inch', plural: 'pounds per square inch', helper: 'poundsPerSquareInch', factor: 6894.757293168361, system: 'imperial' },
  { symbol: 'mmHg', name: 'millimeter of mercury', plural: 'millimeters of mercury', helper: 'millimetersOfMercury', factor: 133.322387415, system: 'other' },
  { symbol: 'inHg', name: 'inch of mercury', plural: 'inches of mercury', helper: 'inchesOfMercury', factor: 3386.389, system: 'imperial' },
  { symbol: 'Torr', name: 'torr', plural: 'torr', helper: 'torr', factor: 101325 / 760, system: 'other', aliases: ['torr'] },
] as const satisfies readonly UnitDef[];
