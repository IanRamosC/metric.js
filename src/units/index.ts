import { length } from './length.js';
import { area } from './area.js';
import { volume } from './volume.js';
import { mass } from './mass.js';
import { time } from './time.js';
import { temperature } from './temperature.js';
import { speed } from './speed.js';
import { angle } from './angle.js';
import { pressure } from './pressure.js';
import { energy } from './energy.js';
import { power } from './power.js';
import { frequency } from './frequency.js';
import { data } from './data.js';

export type { System, UnitDef } from './types.js';

/** All unit tables, in the order `dimensions()` reports them. */
export const TABLES = {
  length,
  area,
  volume,
  mass,
  time,
  temperature,
  speed,
  angle,
  pressure,
  energy,
  power,
  frequency,
  data,
} as const;

type Tables = typeof TABLES;

export type Dimension = keyof Tables;

type Def<D extends Dimension> = Tables[D][number];
type AliasOf<U> = U extends { readonly aliases: readonly (infer A extends string)[] } ? A : never;
/** `cubic meters` → `cubicMeters`, as the runtime derives helper names. */
type Camel<S extends string> = S extends `${infer A} ${infer B}` ? `${A}${Capitalize<Camel<B>>}` : S;
/** A table entry's plural: given, or the name plus "s". */
type PluralOf<U> = U extends { readonly plural: infer P extends string }
  ? P
  : U extends { readonly name: infer N extends string }
    ? `${N}s`
    : never;
type HelperOf<U> = U extends { readonly helper: infer H extends string } ? H : Camel<PluralOf<U>>;

/** Canonical unit symbols, optionally limited to one dimension. */
export type UnitSymbol<D extends Dimension = Dimension> = D extends Dimension ? Def<D>['symbol'] : never;

type Spelling<D extends Dimension> = Def<D>['symbol'] | Def<D>['name'] | PluralOf<Def<D>> | AliasOf<Def<D>>;

/** British spellings of the names: kilometre, millilitres, metres per second. */
type British<K extends string> = K extends `${infer A}meter${infer B}`
  ? `${A}metre${B}`
  : K extends `${infer A}liter${infer B}`
    ? `${A}litre${B}`
    : never;

/**
 * Every spelling accepted for a unit: symbol, alias, name or plural, and
 * British spellings of the names. At runtime names also match in any case.
 */
export type UnitKey<D extends Dimension = Dimension> = D extends Dimension
  ? Spelling<D> | British<Spelling<D>>
  : never;

/** The dimension a unit key belongs to. */
export type DimensionOf<K extends string> = {
  [D in Dimension]: K extends UnitKey<D> ? D : never;
}[Dimension];

/** Fluent helper names, optionally limited to one dimension. */
export type Helper<D extends Dimension = Dimension> = D extends Dimension ? HelperOf<Def<D>> : never;

