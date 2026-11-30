// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: second. `factor` is how many seconds one unit is worth. */
export const time = [
  { symbol: 'ns', name: 'nanosecond', factor: 1e-9, system: 'metric', best: true },
  { symbol: 'µs', name: 'microsecond', factor: 1e-6, system: 'metric', best: true, aliases: ['us', 'μs'] },
  { symbol: 'ms', name: 'millisecond', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cs', name: 'centisecond', factor: 0.01, system: 'metric' },
  { symbol: 'ds', name: 'decisecond', factor: 0.1, system: 'metric' },
  { symbol: 's', name: 'second', factor: 1, system: 'metric', best: true, aliases: ['sec', 'secs'] },
  { symbol: 'min', name: 'minute', factor: 60, system: 'metric', best: true, aliases: ['mins'] },
  { symbol: 'h', name: 'hour', factor: 3600, system: 'metric', best: true, aliases: ['hr', 'hrs'] },
  { symbol: 'd', name: 'day', factor: 86400, system: 'metric', best: true },
  { symbol: 'wk', name: 'week', factor: 604800, system: 'metric', aliases: ['w', 'wks'] },
  { symbol: 'yr', name: 'year', factor: 31536000, system: 'metric', best: true, aliases: ['y', 'yrs'], note: '365 days' },
] as const satisfies readonly UnitDef[];
