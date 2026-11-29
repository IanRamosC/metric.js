// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: joule. `factor` is how many joules one unit is worth. */
export const energy = [
  { symbol: 'J', name: 'joule', plural: 'joules', helper: 'joules', factor: 1, system: 'metric', best: true },
  { symbol: 'kJ', name: 'kilojoule', plural: 'kilojoules', helper: 'kilojoules', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MJ', name: 'megajoule', plural: 'megajoules', helper: 'megajoules', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GJ', name: 'gigajoule', plural: 'gigajoules', helper: 'gigajoules', factor: 1e9, system: 'metric', best: true },
  { symbol: 'Wh', name: 'watt-hour', plural: 'watt-hours', helper: 'wattHours', factor: 3600, system: 'other' },
  { symbol: 'kWh', name: 'kilowatt-hour', plural: 'kilowatt-hours', helper: 'kilowattHours', factor: 3.6e6, system: 'other' },
  { symbol: 'cal', name: 'calorie', plural: 'calories', helper: 'calories', factor: 4.184, system: 'other' },
  { symbol: 'kcal', name: 'kilocalorie', plural: 'kilocalories', helper: 'kilocalories', factor: 4184, system: 'other', aliases: ['Cal'] },
  { symbol: 'eV', name: 'electronvolt', plural: 'electronvolts', helper: 'electronvolts', factor: 1.602176634e-19, system: 'other' },
  { symbol: 'BTU', name: 'British thermal unit', plural: 'British thermal units', helper: 'britishThermalUnits', factor: 1055.05585262, system: 'imperial', aliases: ['Btu'] },
  { symbol: 'ft-lb', name: 'foot-pound', plural: 'foot-pounds', helper: 'footPounds', factor: 1.3558179483314003, system: 'imperial', aliases: ['ft-lbf', 'ft·lbf'] },
] as const satisfies readonly UnitDef[];
