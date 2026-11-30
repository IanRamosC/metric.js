// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: liter. `factor` is how many liters one unit is worth. */
export const volume = [
  { symbol: 'mL', name: 'milliliter', plural: 'milliliters', helper: 'milliliters', factor: 0.001, system: 'metric', best: true, aliases: ['ml', 'cm³', 'cm3', 'cc'] },
  { symbol: 'cL', name: 'centiliter', plural: 'centiliters', helper: 'centiliters', factor: 0.01, system: 'metric', aliases: ['cl'] },
  { symbol: 'dL', name: 'deciliter', plural: 'deciliters', helper: 'deciliters', factor: 0.1, system: 'metric', aliases: ['dl'] },
  { symbol: 'L', name: 'liter', plural: 'liters', helper: 'liters', factor: 1, system: 'metric', best: true, aliases: ['l', 'litre'] },
  { symbol: 'm³', name: 'cubic meter', plural: 'cubic meters', helper: 'cubicMeters', factor: 1000, system: 'metric', best: true, aliases: ['m3'] },
  { symbol: 'tsp', name: 'teaspoon', plural: 'teaspoons', helper: 'teaspoons', factor: 0.00492892159375, system: 'us', best: true },
  { symbol: 'tbsp', name: 'tablespoon', plural: 'tablespoons', helper: 'tablespoons', factor: 0.01478676478125, system: 'us', best: true },
  { symbol: 'fl-oz', name: 'fluid ounce', plural: 'fluid ounces', helper: 'fluidOunces', factor: 0.0295735295625, system: 'us', best: true, aliases: ['floz', 'fl oz'] },
  { symbol: 'cup', name: 'cup', plural: 'cups', helper: 'cups', factor: 0.2365882365, system: 'us', best: true },
  { symbol: 'pt', name: 'pint', plural: 'pints', helper: 'pints', factor: 0.473176473, system: 'us', best: true },
  { symbol: 'qt', name: 'quart', plural: 'quarts', helper: 'quarts', factor: 0.946352946, system: 'us', best: true },
  { symbol: 'gal', name: 'gallon', plural: 'gallons', helper: 'gallons', factor: 3.785411784, system: 'us', best: true },
  { symbol: 'imp-fl-oz', name: 'imperial fluid ounce', plural: 'imperial fluid ounces', helper: 'imperialFluidOunces', factor: 0.0284130625, system: 'imperial', best: true },
  { symbol: 'imp-pt', name: 'imperial pint', plural: 'imperial pints', helper: 'imperialPints', factor: 0.56826125, system: 'imperial', best: true },
  { symbol: 'imp-gal', name: 'imperial gallon', plural: 'imperial gallons', helper: 'imperialGallons', factor: 4.54609, system: 'imperial', best: true },
  { symbol: 'in³', name: 'cubic inch', plural: 'cubic inches', helper: 'cubicInches', factor: 0.016387064, system: 'other', aliases: ['in3'] },
  { symbol: 'ft³', name: 'cubic foot', plural: 'cubic feet', helper: 'cubicFeet', factor: 28.316846592, system: 'other', aliases: ['ft3'] },
] as const satisfies readonly UnitDef[];
