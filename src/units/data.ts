// One unit per line. These tables are the single source of truth for conversions, types and docs.
import type { UnitDef } from './types.js';

/** Base unit: byte. `factor` is how many bytes one unit is worth. */
export const data = [
  { symbol: 'b', name: 'bit', plural: 'bits', helper: 'bits', factor: 0.125, system: 'bit', best: true },
  { symbol: 'kb', name: 'kilobit', plural: 'kilobits', helper: 'kilobits', factor: 125, system: 'bit', best: true },
  { symbol: 'Mb', name: 'megabit', plural: 'megabits', helper: 'megabits', factor: 1.25e5, system: 'bit', best: true },
  { symbol: 'Gb', name: 'gigabit', plural: 'gigabits', helper: 'gigabits', factor: 1.25e8, system: 'bit', best: true },
  { symbol: 'B', name: 'byte', plural: 'bytes', helper: 'bytes', factor: 1, system: 'metric', best: true },
  { symbol: 'kB', name: 'kilobyte', plural: 'kilobytes', helper: 'kilobytes', factor: 1e3, system: 'metric', best: true },
  { symbol: 'MB', name: 'megabyte', plural: 'megabytes', helper: 'megabytes', factor: 1e6, system: 'metric', best: true },
  { symbol: 'GB', name: 'gigabyte', plural: 'gigabytes', helper: 'gigabytes', factor: 1e9, system: 'metric', best: true },
  { symbol: 'TB', name: 'terabyte', plural: 'terabytes', helper: 'terabytes', factor: 1e12, system: 'metric', best: true },
  { symbol: 'PB', name: 'petabyte', plural: 'petabytes', helper: 'petabytes', factor: 1e15, system: 'metric', best: true },
  { symbol: 'KiB', name: 'kibibyte', plural: 'kibibytes', helper: 'kibibytes', factor: 1024, system: 'iec', best: true },
  { symbol: 'MiB', name: 'mebibyte', plural: 'mebibytes', helper: 'mebibytes', factor: 1048576, system: 'iec', best: true },
  { symbol: 'GiB', name: 'gibibyte', plural: 'gibibytes', helper: 'gibibytes', factor: 1073741824, system: 'iec', best: true },
  { symbol: 'TiB', name: 'tebibyte', plural: 'tebibytes', helper: 'tebibytes', factor: 1099511627776, system: 'iec', best: true },
] as const satisfies readonly UnitDef[];
