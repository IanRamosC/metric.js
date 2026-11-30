import { MetricError } from './errors.js';
import { findUnit, unitsIn, type ResolvedUnit } from './registry.js';
import { TABLES, type Dimension, type DimensionOf, type System, type UnitKey, type UnitSymbol } from './units/index.js';
import type { FluentQuantity } from './types.js';
import { toNumber } from './value.js';

/**
 * The unit parameter of `to()` and `as()`. For a unit of another dimension,
 * the parameter type becomes a message, so the error reads
 * `... not assignable to parameter of type '"kg is not a unit of length"'`.
 */
export type UnitOf<D extends Dimension, U extends string> = U extends UnitKey<D>
  ? U
  : [Dimension] extends [D]
    ? `${U} is not a known unit`
    : `${U} is not a unit of ${D}`;

const significant = (x: number): number => Number(x.toPrecision(15));

/**
 * Linear units: one multiply and one divide, then 15 significant digits,
 * which removes float noise (1.1 m is 110 cm, not 110.00000000000001).
 * Affine units (temperature) also round to 10 decimal places, because
 * adding and subtracting offsets leaves errors around 1e-14 near zero.
 */
export const convertValue = (value: number, from: ResolvedUnit, to: ResolvedUnit): number => {
  if (from === to) return value;
  let result: number;
  if (from.offset === 0 && to.offset === 0) {
    // Ratio first, so huge values that fit in the target unit don't overflow on the way
    result = significant(value * (from.factor / to.factor));
  } else {
    const raw = (value + from.offset) * (from.factor / to.factor) - to.offset;
    result = significant(Math.abs(raw) < 1e5 ? Math.round(raw * 1e10) / 1e10 : raw);
  }
  if (!Number.isFinite(result)) {
    throw new MetricError('OUT_OF_RANGE', `${value} ${from.symbol} in ${to.symbol} is out of range.`);
  }
  return result + 0;
};

export interface BestOptions<D extends Dimension, U extends readonly string[] = readonly UnitKey<D>[]> {
  /** Measurement system to pick from. Defaults to the source unit's; units outside a system (`other`) are returned unchanged. */
  readonly system?: System;
  /** Pick from exactly these units instead. */
  readonly units?: { readonly [K in keyof U]: UnitOf<D, U[K] & string> };
}

export interface FormatOptions {
  /** Maximum fraction digits, 0 to 20. Default 2, or 2 significant digits for values that would otherwise print as 0. */
  readonly digits?: number;
  /** `short` uses the symbol (`1.5 km`), `long` the name (`1.5 kilometers`). */
  readonly style?: 'short' | 'long';
  /** Any locale `Intl.NumberFormat` accepts. Defaults to `en-US`, so output is the same everywhere. */
  readonly locale?: string;
}

const SYSTEMS: readonly System[] = ['metric', 'imperial', 'us', 'iec', 'bit', 'other'];

const UNITS = new WeakMap<object, ResolvedUnit>();

/** Internal: the resolved unit behind a quantity. */
export const unitOf = (quantity: object): ResolvedUnit => UNITS.get(quantity) as ResolvedUnit;

/** An immutable value in a unit. Create one with `convert()` or a fluent helper. */
export class Quantity<D extends Dimension = Dimension> {
  readonly value: number;
  /** Canonical symbol of the unit, e.g. `km` or `°C`. */
  readonly unit: UnitSymbol<D>;
  readonly dimension: D;

  /** @internal Use `convert()` instead. */
  constructor(value: number, unit: ResolvedUnit) {
    this.value = value;
    this.unit = unit.symbol as UnitSymbol<D>;
    this.dimension = unit.dimension as D;
    UNITS.set(this, unit);
    Object.freeze(this);
  }

  /** The value in another unit of the same dimension. */
  to<const U extends UnitKey<D> | (string & {})>(unit: UnitOf<D, U>): number {
    return convertValue(this.value, unitOf(this), target(this, unit));
  }

  /** The same quantity expressed in another unit. */
  as<const U extends UnitKey<D> | (string & {})>(unit: UnitOf<D, U>): FluentQuantity<D> {
    const to = target(this, unit);
    return create(convertValue(this.value, unitOf(this), to), to) as FluentQuantity<D>;
  }

  /** Re-express in the most readable unit: the largest one where the value is at least 1. */
  toBest<const U extends readonly (UnitKey<D> | (string & {}))[] = readonly UnitKey<D>[]>(
    options: BestOptions<D, U> = {},
  ): FluentQuantity<D> {
    const from = unitOf(this);
    const self = this as unknown as FluentQuantity<D>;
    if (this.value === 0) return self;

    let candidates: ResolvedUnit[];
    if (options.units) {
      candidates = options.units.map((unit) => target(this, unit));
    } else {
      const system = options.system ?? from.system;
      if (!SYSTEMS.includes(system)) {
        throw new MetricError('INVALID_VALUE', `Unknown system ${JSON.stringify(system)}. Expected one of: ${SYSTEMS.join(', ')}.`);
      }
      const inSystem = (wanted: System) =>
        unitsIn(from.dimension).filter((unit) => unit.best && unit.system === wanted);
      candidates = inSystem(system);
      // Length, area and mass share their customary units between the US and
      // the UK; those are tagged imperial.
      if (candidates.length === 0 && system === 'us') candidates = inSystem('imperial');
    }
    if (candidates.length === 0) return self;

    const sorted = [...candidates].sort((a, b) => a.factor - b.factor);
    const chosen =
      [...sorted].reverse().find((unit) => Math.abs(convertValue(this.value, from, unit)) >= 1) ?? sorted[0];
    return chosen === undefined || chosen === from
      ? self
      : (create(convertValue(this.value, from, chosen), chosen) as FluentQuantity<D>);
  }

  /**
   * `1.5 km`, or `1.5 kilometers` with `style: 'long'`. Without `digits`, a
   * value that would round to 0 is shown to 2 significant digits instead
   * (`0.004 m`).
   */
  format(options: FormatOptions = {}): string {
    const { digits, style = 'short', locale = 'en-US' } = options;
    if (digits !== undefined && (!Number.isInteger(digits) || digits < 0 || digits > 20)) {
      throw new MetricError('INVALID_VALUE', `Expected digits to be an integer from 0 to 20, got ${String(digits)}.`);
    }
    if (style !== 'short' && style !== 'long') {
      throw new MetricError('INVALID_VALUE', `Expected style to be "short" or "long", got ${JSON.stringify(style)}.`);
    }
    let rounding: Rounding = digits ?? 2;
    // Round the way Intl does, so "-0.001" prints as 0 and singular/plural
    // follows the printed number (1.005 prints as 1.01: plural).
    let printed = Number(numberFormat('en-US', rounding, false).format(this.value));
    if (printed === 0 && this.value !== 0 && digits === undefined) {
      rounding = Math.abs(this.value) < 1e-6 ? 'scientific' : 'significant';
      printed = Number(numberFormat('en-US', rounding, false).format(this.value));
    }
    const unit = unitOf(this);
    let number = numberFormat(locale, rounding, true).format(printed === 0 ? 0 : this.value);
    // Intl writes 1.5E-7; JavaScript writes 1.5e-7, which is what readers expect
    if (rounding === 'scientific') number = number.replace('E', 'e');
    if (style === 'short') return `${number} ${unit.symbol}`;
    return `${number} ${Math.abs(printed) === 1 ? unit.name : unit.plural}`;
  }

  toString(): string {
    return this.format();
  }

  /**
   * Quantities are strings in templates and concatenation, but not numbers:
   * `a > b` would compare text ("10 km" < "9 km"), so it throws instead.
   */
  [Symbol.toPrimitive](hint: string): string {
    if (hint === 'number') {
      throw new MetricError(
        'INVALID_VALUE',
        `Cannot use ${this.format()} as a number. Use .value, or convert both sides to one unit: a.to('${this.unit}') > b.to('${this.unit}').`,
      );
    }
    return this.format();
  }
}

/** Fraction digits, or 2 significant digits for values that would round to 0 (scientific below 1e-6). */
type Rounding = number | 'significant' | 'scientific';

const FORMATTERS = new Map<string, Intl.NumberFormat>();

/** Intl.NumberFormat is slow to create, so keep one per locale and rounding. */
const numberFormat = (locale: string, rounding: Rounding, grouping: boolean): Intl.NumberFormat => {
  const key = `${locale}|${rounding}|${grouping}`;
  let formatter = FORMATTERS.get(key);
  if (!formatter) {
    try {
      formatter = new Intl.NumberFormat(locale, {
        ...(typeof rounding === 'number' ? { maximumFractionDigits: rounding } : { maximumSignificantDigits: 2 }),
        ...(rounding === 'scientific' ? { notation: 'scientific' as const } : {}),
        // Leave grouping at the locale default, which differs from `true` in some locales
        ...(grouping ? {} : { useGrouping: false }),
      });
    } catch {
      throw new MetricError('INVALID_VALUE', `Unsupported locale ${JSON.stringify(locale)}.`);
    }
    if (FORMATTERS.size >= 100) FORMATTERS.clear();
    FORMATTERS.set(key, formatter);
  }
  return formatter;
};

const target = (quantity: object, unit: unknown): ResolvedUnit => {
  const from = unitOf(quantity);
  const to = findUnit(unit);
  if (to.dimension !== from.dimension) {
    throw new MetricError(
      'INCOMPATIBLE_UNITS',
      `Cannot convert "${from.symbol}" (${from.dimension}) to "${to.symbol}" (${to.dimension}).`,
    );
  }
  return to;
};

/** One Quantity subclass per dimension, so the fluent API can add to-methods per dimension. */
type QuantityClass = new (value: number, unit: ResolvedUnit) => Quantity;

export const CLASSES = new Map<Dimension, QuantityClass>(
  (Object.keys(TABLES) as Dimension[]).map((dimension): [Dimension, QuantityClass] => [dimension, class extends Quantity {}]),
);

export const create = (value: number, unit: ResolvedUnit): Quantity => {
  const Class = CLASSES.get(unit.dimension) ?? Quantity;
  return new Class(value, unit);
};

/** Start a conversion: `convert(5, 'km').to('mi')`. */
export const convert = <const U extends UnitKey | (string & {})>(
  value: number | string,
  unit: UnitOf<Dimension, U>,
): FluentQuantity<DimensionOf<U>> => create(toNumber(value), findUnit(unit)) as FluentQuantity<DimensionOf<U>>;
