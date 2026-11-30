import { MetricError } from './errors.js';
import { addLegacyHelpers, helpers } from './fluent.js';
import { parse } from './parse.js';
import { convert } from './quantity.js';
import { describe, dimensions, isUnit, units } from './registry.js';
import type { Helpers, LegacyHelpers } from './types.js';
import { VERSION } from './version.js';

export type { ErrorCode } from './errors.js';
export type { BestOptions, FormatOptions, Quantity, UnitOf } from './quantity.js';
export type { UnitInfo } from './registry.js';
export type { DeprecatedToMethods, FluentQuantity, Helpers, LegacyHelpers, ToMethods } from './types.js';
export type { Dimension, DimensionOf, Helper, System, UnitKey, UnitSymbol } from './units/index.js';
export { MetricError, convert, describe, dimensions, isUnit, parse, units, VERSION as version };

const api = {
  convert,
  parse,
  units,
  dimensions,
  describe,
  isUnit,
  MetricError,
  version: VERSION,
};

/** The default export: the string API plus one fluent helper per unit. */
export type Metric = Helpers & LegacyHelpers & typeof api;

const metric = Object.assign({}, helpers, api) as unknown as Metric;
addLegacyHelpers(metric);

export default metric;
