// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: joule. `factor` is how many joules one unit is worth. */
export const energy = [
  { symbol: 'J', name: 'joule', factor: 1, system: 'metric', best: true },
  { symbol: 'kJ', name: 'kilojoule', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MJ', name: 'megajoule', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GJ', name: 'gigajoule', factor: 1e9, system: 'metric', best: true },
  { symbol: 'Wh', name: 'watt-hour', helper: 'wattHours', factor: 3600, system: 'other' },
  { symbol: 'kWh', name: 'kilowatt-hour', helper: 'kilowattHours', factor: 3.6e6, system: 'other' },
  { symbol: 'cal', name: 'calorie', factor: 4.184, system: 'other' },
  { symbol: 'kcal', name: 'kilocalorie', factor: 4184, system: 'other', aliases: ['Cal'] },
  { symbol: 'eV', name: 'electronvolt', factor: 1.602176634e-19, system: 'other' },
  { symbol: 'BTU', name: 'British thermal unit', helper: 'britishThermalUnits', factor: 1055.05585262, system: 'imperial', aliases: ['Btu'] },
  { symbol: 'ft-lb', name: 'foot-pound', helper: 'footPounds', factor: 1.3558179483314003, system: 'imperial', aliases: ['ft-lbf', 'ft·lbf'] },
] as const satisfies readonly UnitDef[];
