import type { BestOptions, FormatOptions } from './quantity.js';
import type { Dimension, Helper, UnitKey } from './units/index.js';

/** `toMiles()`, `toKilograms()`… for every unit of a dimension. */
export type ToMethods<D extends Dimension> = {
  [H in Helper<D> as `to${Capitalize<H>}`]: () => number;
};

interface LegacyToMethods {
  length: {
    /** @deprecated Use `toLightYears()`. Removed in 3.0. */
    toLightyears(): number;
    /** @deprecated Use `toMillimeters()`. Removed in 3.0. */
    toMillimimeters(): number;
    /** @deprecated Use `toFeet()`. Removed in 3.0. */
    toFeets(): number;
  };
  area: {
    /** @deprecated Use `toSquareFeet()`. Removed in 3.0. */
    toSquareFoots(): number;
  };
  mass: {
    /** @deprecated Use `toMilligrams()`. Removed in 3.0. */
    toMillimigrams(): number;
    /** @deprecated Use `toLongTons()`. Removed in 3.0. */
    toLongtons(): number;
  };
  speed: {
    /** @deprecated Use `toFeetPerSecond()`. Removed in 3.0. */
    toFootsPerSecond(): number;
    /** @deprecated Use `toMetersPerSecond()`. Removed in 3.0. */
    toMetersPerSeconds(): number;
    /** @deprecated Use `toKnots()`. Removed in 3.0. */
    toKnot(): number;
  };
}

type Legacy<D extends Dimension> = D extends keyof LegacyToMethods ? LegacyToMethods[D] : unknown;

type IsUnion<T, U = T> = T extends unknown ? ([U] extends [T] ? false : true) : never;

/**
 * A quantity with the fluent to-methods of its dimension. When the dimension
 * isn't known at compile time (parse(), isUnit()), only the string API is
 * typed: `.to()` accepts any unit and the dimension is checked at runtime.
 */
export type FluentQuantity<D extends Dimension = Dimension> = true extends IsUnion<D>
  ? QuantityLike<D>
  : QuantityLike<D> & ToMethods<D> & Legacy<D>;

/** The public shape of a Quantity (see quantity.ts). */
export interface QuantityLike<D extends Dimension> {
  readonly value: number;
  readonly unit: string;
  readonly dimension: D;
  to(unit: UnitKey<D>): number;
  as(unit: UnitKey<D>): FluentQuantity<D>;
  toBest(options?: BestOptions<D>): FluentQuantity<D>;
  format(options?: FormatOptions): string;
  toString(): string;
}

type DimensionOfHelper<H extends string> = {
  [D in Dimension]: H extends Helper<D> ? D : never;
}[Dimension];

export type Helpers = {
  [H in Helper]: (value: number | string) => FluentQuantity<DimensionOfHelper<H>>;
};

export interface LegacyHelpers {
  /** @deprecated Use `lightYears()`. Removed in 3.0. */
  lightyears(value: number | string): FluentQuantity<'length'>;
  /** @deprecated Use `feet()`. Removed in 3.0. */
  feets(value: number | string): FluentQuantity<'length'>;
  /** @deprecated Use `squareFeet()`. Removed in 3.0. */
  squareFoots(value: number | string): FluentQuantity<'area'>;
  /** @deprecated Use `feetPerSecond()`. Removed in 3.0. */
  footsPerSecond(value: number | string): FluentQuantity<'speed'>;
  /** @deprecated Use `longTons()`. Removed in 3.0. */
  longtons(value: number | string): FluentQuantity<'mass'>;
  /** @deprecated Use `knots()`. Removed in 3.0. */
  knot(value: number | string): FluentQuantity<'speed'>;
}
