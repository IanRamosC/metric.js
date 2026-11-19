import { MetricError } from './errors.js';
import { findUnit, type ResolvedUnit } from './registry.js';
import { TABLES, type Dimension, type DimensionOf, type UnitKey } from './units/index.js';
import { toNumber } from './value.js';

const significant = (x: number): number => Number(x.toPrecision(15));

/**
 * Linear units: one multiply and one divide, then 15 significant digits,
 * which removes float noise (1.1 m is 110 cm, not 110.00000000000001).
 * Affine units (temperature) also round to 10 decimal places, because
 * adding and subtracting offsets leaves errors around 1e-14 near zero.
 */
export const convertValue = (value: number, from: ResolvedUnit, to: ResolvedUnit): number => {
  if (from === to) return value;
  const result =
    from.offset === 0 && to.offset === 0
      ? significant((value * from.factor) / to.factor)
      : significant(Math.round((((value + from.offset) * from.factor) / to.factor - to.offset) * 1e10) / 1e10);
  if (!Number.isFinite(result)) {
    throw new MetricError('OUT_OF_RANGE', `${value} ${from.symbol} in ${to.symbol} is out of range.`);
  }
  return result + 0;
};

const UNITS = new WeakMap<Quantity, ResolvedUnit>();

/** Internal: the resolved unit behind a quantity. */
export const unitOf = (quantity: Quantity): ResolvedUnit => UNITS.get(quantity) as ResolvedUnit;

/** An immutable value in a unit. Create one with `convert()` or a fluent helper. */
export class Quantity<D extends Dimension = Dimension> {
  readonly value: number;
  /** Canonical symbol of the unit, e.g. `km` or `°C`. */
  readonly unit: string;
  readonly dimension: D;

  /** @internal Use `convert()` instead. */
  constructor(value: number, unit: ResolvedUnit) {
    this.value = value;
    this.unit = unit.symbol;
    this.dimension = unit.dimension as D;
    UNITS.set(this, unit);
    Object.freeze(this);
  }

  /** The value in another unit of the same dimension. */
  to(unit: UnitKey<D>): number {
    return convertValue(this.value, unitOf(this), target(this, unit));
  }

  /** The same quantity expressed in another unit. */
  as(unit: UnitKey<D>): Quantity<D> {
    const to = target(this, unit);
    return create(convertValue(this.value, unitOf(this), to), to) as Quantity<D>;
  }
}

const target = (quantity: Quantity, unit: unknown): ResolvedUnit => {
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
export const convert = <const U extends UnitKey>(value: number | string, unit: U): Quantity<DimensionOf<U>> =>
  create(toNumber(value), findUnit(unit)) as Quantity<DimensionOf<U>>;
