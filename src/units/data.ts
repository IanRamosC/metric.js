// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: byte. `factor` is how many bytes one unit is worth. */
export const data = [
  { symbol: 'b', name: 'bit', factor: 0.125, system: 'bit', best: true },
  { symbol: 'kb', name: 'kilobit', factor: 125, system: 'bit', best: true },
  { symbol: 'Mb', name: 'megabit', factor: 1.25e5, system: 'bit', best: true },
  { symbol: 'Gb', name: 'gigabit', factor: 1.25e8, system: 'bit', best: true },
  { symbol: 'B', name: 'byte', factor: 1, system: 'metric', best: true },
  { symbol: 'kB', name: 'kilobyte', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MB', name: 'megabyte', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GB', name: 'gigabyte', factor: 1e9, system: 'metric', best: true },
  { symbol: 'TB', name: 'terabyte', factor: 1e12, system: 'metric', best: true },
  { symbol: 'PB', name: 'petabyte', factor: 1e15, system: 'metric', best: true },
  { symbol: 'KiB', name: 'kibibyte', factor: 1024, system: 'iec', best: true },
  { symbol: 'MiB', name: 'mebibyte', factor: 1048576, system: 'iec', best: true },
  { symbol: 'GiB', name: 'gibibyte', factor: 1073741824, system: 'iec', best: true },
  { symbol: 'TiB', name: 'tebibyte', factor: 1099511627776, system: 'iec', best: true },
] as const satisfies readonly UnitDef[];
