import { MetricError } from './errors.js';
import { describe, dimensions, isUnit, units } from './registry.js';
import { VERSION } from './version.js';

export type { ErrorCode } from './errors.js';
export type { UnitInfo } from './registry.js';
export type { Dimension, DimensionOf, Helper, System, UnitKey, UnitSymbol } from './units/index.js';
export { MetricError, describe, dimensions, isUnit, units, VERSION as version };

const metric = {
  describe,
  dimensions,
  isUnit,
  units,
  MetricError,
  version: VERSION,
};

export default metric;
