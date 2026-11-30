// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: kelvin. `factor` is how many kelvins one unit is worth. */
export const temperature = [
  { symbol: 'K', name: 'kelvin', plural: 'kelvins', helper: 'kelvin', factor: 1, system: 'other' },
  { symbol: '°C', name: 'degree Celsius', plural: 'degrees Celsius', helper: 'celsius', factor: 1, offset: 273.15, system: 'other', aliases: ['C', 'degC', '℃', 'celsius', 'Celsius', 'degrees C', 'degree C', 'deg C'] },
  { symbol: '°F', name: 'degree Fahrenheit', plural: 'degrees Fahrenheit', helper: 'fahrenheit', factor: 5 / 9, offset: 459.67, system: 'other', aliases: ['F', 'degF', '℉', 'fahrenheit', 'Fahrenheit', 'degrees F', 'degree F', 'deg F'] },
  { symbol: '°R', name: 'degree Rankine', plural: 'degrees Rankine', helper: 'rankine', factor: 5 / 9, system: 'other', aliases: ['R', 'degR', 'rankine', 'Rankine'] },
] as const satisfies readonly UnitDef[];
