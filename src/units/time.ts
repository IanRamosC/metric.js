// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: second. `factor` is how many seconds one unit is worth. */
export const time = [
  { symbol: 'ns', name: 'nanosecond', plural: 'nanoseconds', helper: 'nanoseconds', factor: 1e-9, system: 'metric', best: true },
  { symbol: 'µs', name: 'microsecond', plural: 'microseconds', helper: 'microseconds', factor: 1e-6, system: 'metric', best: true, aliases: ['us', 'μs'] },
  { symbol: 'ms', name: 'millisecond', plural: 'milliseconds', helper: 'milliseconds', factor: 0.001, system: 'metric', best: true },
  { symbol: 'cs', name: 'centisecond', plural: 'centiseconds', helper: 'centiseconds', factor: 0.01, system: 'metric' },
  { symbol: 'ds', name: 'decisecond', plural: 'deciseconds', helper: 'deciseconds', factor: 0.1, system: 'metric' },
  { symbol: 's', name: 'second', plural: 'seconds', helper: 'seconds', factor: 1, system: 'metric', best: true, aliases: ['sec', 'secs'] },
  { symbol: 'min', name: 'minute', plural: 'minutes', helper: 'minutes', factor: 60, system: 'metric', best: true, aliases: ['mins'] },
  { symbol: 'h', name: 'hour', plural: 'hours', helper: 'hours', factor: 3600, system: 'metric', best: true, aliases: ['hr', 'hrs'] },
  { symbol: 'd', name: 'day', plural: 'days', helper: 'days', factor: 86400, system: 'metric', best: true },
  { symbol: 'wk', name: 'week', plural: 'weeks', helper: 'weeks', factor: 604800, system: 'metric', aliases: ['w', 'wks'] },
  { symbol: 'yr', name: 'year', plural: 'years', helper: 'years', factor: 31536000, system: 'metric', best: true, aliases: ['y', 'yrs'], note: '365 days' },
] as const satisfies readonly UnitDef[];
