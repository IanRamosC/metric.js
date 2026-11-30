// CommonJS declarations: `export =` the default object, with the public
// types merged in so `import { type UnitKey } from 'metricjs'` works too.
// ./types.js is a CommonJS-format copy of index.d.mts (scripts/postbuild.mjs).
type M = typeof import('./types.js');
type Dimension = import('./types.js').Dimension;

declare const metric: M['default'];

declare namespace metric {
  export type { Dimension };
  export type UnitKey<D extends Dimension = Dimension> = import('./types.js').UnitKey<D>;
  export type UnitSymbol<D extends Dimension = Dimension> = import('./types.js').UnitSymbol<D>;
  export type DimensionOf<K extends string> = import('./types.js').DimensionOf<K>;
  export type Helper<D extends Dimension = Dimension> = import('./types.js').Helper<D>;
  export type System = import('./types.js').System;
  export type Quantity<D extends Dimension = Dimension> = import('./types.js').Quantity<D>;
  export type FluentQuantity<D extends Dimension = Dimension> = import('./types.js').FluentQuantity<D>;
  export type ToMethods<D extends Dimension> = import('./types.js').ToMethods<D>;
  export type BestOptions<D extends Dimension, U extends readonly string[] = readonly import('./types.js').UnitKey<D>[]> = import('./types.js').BestOptions<D, U>;
  export type FormatOptions = import('./types.js').FormatOptions;
  export type UnitOf<D extends import('./types.js').Dimension, U extends string> = import('./types.js').UnitOf<D, U>;
  export type UnitInfo = import('./types.js').UnitInfo;
  export type ErrorCode = import('./types.js').ErrorCode;
  export type Metric = import('./types.js').Metric;
  export type MetricError = import('./types.js').MetricError;
}

export = metric;
