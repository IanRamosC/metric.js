// CommonJS declarations: `export =` the default object, with the public
// types merged in so `import { type UnitKey } from 'metricjs'` works too.
type M = typeof import('./index.mjs');
type Dimension = import('./index.mjs').Dimension;

declare const metric: M['default'];

declare namespace metric {
  export type { Dimension };
  export type UnitKey<D extends Dimension = Dimension> = import('./index.mjs').UnitKey<D>;
  export type UnitSymbol<D extends Dimension = Dimension> = import('./index.mjs').UnitSymbol<D>;
  export type DimensionOf<K extends string> = import('./index.mjs').DimensionOf<K>;
  export type Helper<D extends Dimension = Dimension> = import('./index.mjs').Helper<D>;
  export type System = import('./index.mjs').System;
  export type Quantity<D extends Dimension = Dimension> = import('./index.mjs').Quantity<D>;
  export type FluentQuantity<D extends Dimension = Dimension> = import('./index.mjs').FluentQuantity<D>;
  export type ToMethods<D extends Dimension> = import('./index.mjs').ToMethods<D>;
  export type BestOptions<D extends Dimension> = import('./index.mjs').BestOptions<D>;
  export type FormatOptions = import('./index.mjs').FormatOptions;
  export type UnitInfo = import('./index.mjs').UnitInfo;
  export type ErrorCode = import('./index.mjs').ErrorCode;
  export type Metric = import('./index.mjs').Metric;
  export type MetricError = import('./index.mjs').MetricError;
}

export = metric;
