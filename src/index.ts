import { MetricError } from './errors.js';
import { convert } from './quantity.js';
import { describe, dimensions, isUnit, units } from './registry.js';
import { VERSION } from './version.js';

export type { ErrorCode } from './errors.js';
export type { BestOptions, FormatOptions, Quantity } from './quantity.js';
export type { UnitInfo } from './registry.js';
export type { Dimension, DimensionOf, Helper, System, UnitKey, UnitSymbol } from './units/index.js';
export { MetricError, convert, describe, dimensions, isUnit, units, VERSION as version };

const metric = {
  convert,
  describe,
  dimensions,
  isUnit,
  units,
  MetricError,
  version: VERSION,
};

export default metric;
