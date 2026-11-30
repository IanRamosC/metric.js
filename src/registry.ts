import { MetricError, show } from './errors.js';
import { TABLES, type Dimension, type DimensionOf, type System, type UnitDef, type UnitKey, type UnitSymbol } from './units/index.js';

export interface ResolvedUnit extends UnitDef {
  readonly plural: string;
  readonly helper: string;
  readonly dimension: Dimension;
  readonly offset: number;
  readonly aliases: readonly string[];
}

/** Public description of a unit. */
export interface UnitInfo<D extends Dimension = Dimension> {
  readonly symbol: UnitSymbol<D>;
  readonly name: string;
  readonly plural: string;
  readonly dimension: D;
  readonly system: System;
  readonly aliases: readonly string[];
  readonly note?: string;
}

const DIMENSIONS = Object.keys(TABLES) as Dimension[];
const ALL: ResolvedUnit[] = [];
const BY_DIMENSION = new Map<Dimension, ResolvedUnit[]>();
/** Symbols and aliases: case-sensitive. */
const EXACT = new Map<string, ResolvedUnit>();
/** Names and plurals: case-insensitive. */
const FOLDED = new Map<string, ResolvedUnit>();

for (const dimension of DIMENSIONS) {
  const list: ResolvedUnit[] = [];
  for (const def of TABLES[dimension] as readonly UnitDef[]) {
    const plural = def.plural ?? `${def.name}s`;
    const unit: ResolvedUnit = Object.freeze({
      ...def,
      plural,
      helper: def.helper ?? plural.replace(/ (\w)/g, (_, letter: string) => letter.toUpperCase()),
      dimension,
      offset: def.offset ?? 0,
      aliases: Object.freeze([...(def.aliases ?? [])]),
    });
    list.push(unit);
    ALL.push(unit);
    for (const key of [unit.symbol, ...unit.aliases]) EXACT.set(key, unit);
    // Names, plurals and word-like aliases (celsius, sqft) match in any case
    const words = unit.aliases.filter((alias) => /^[a-z][a-z ]{3,}$/i.test(alias));
    for (const key of [unit.name, unit.plural, ...words]) FOLDED.set(key.toLowerCase(), unit);
  }
  BY_DIMENSION.set(dimension, list);
}

/** British spellings: metre, litre (kilometres, millilitre, ...). */
const american = (key: string): string => key.replace(/metre/g, 'meter').replace(/litre/g, 'liter');

const find = (key: string): ResolvedUnit | undefined => {
  const folded = key.toLowerCase();
  return EXACT.get(key) ?? FOLDED.get(folded) ?? FOLDED.get(american(folded));
};

/** Typed-out forms of the table spellings: m^2, ° C, km / h. */
const tidy = (key: string): string =>
  key.replace(/\^2$/, '²').replace(/\^3$/, '³').replace(/°\s+/, '°').replace(/\s*\/\s*/, '/');

export const lookup = (unit: string): ResolvedUnit | undefined => {
  const key = unit.trim();
  return find(key) ?? find(tidy(key));
};

const distance = (a: string, b: string): number => {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        (previous[j] ?? 0) + 1,
        (current[j - 1] ?? 0) + 1,
        (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length] ?? 0;
};

const commonPrefix = (a: string, b: string): number => {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
};

/**
 * Units the input could have meant. Spellings that differ only in case are
 * all returned (`mb`: `MB` and `Mb`), bytes before bits. Otherwise the
 * closest spelling, compared case-insensitively and allowing one edit per
 * four characters (at least one); ties go to the longer shared start
 * (`kmm`: `km`, not `mm`), then the smaller case-sensitive distance, then
 * table order.
 */
export const suggest = (unit: string): string[] => {
  unit = unit.trim();
  if (unit.length < 2) return [];
  const folded = unit.toLowerCase();
  const sameLetters = ALL.filter((candidate) =>
    [candidate.symbol, ...candidate.aliases].some((key) => key.toLowerCase() === folded),
  );
  if (sameLetters.length > 0) {
    return [...sameLetters]
      .sort((a, b) => Number(a.system === 'bit') - Number(b.system === 'bit'))
      .map((candidate) => candidate.symbol);
  }
  const limit = Math.max(1, Math.floor(unit.length / 4));
  let best: { key: string; score: number; prefix: number; exact: number } | undefined;
  for (const candidate of ALL) {
    for (const key of [candidate.symbol, ...candidate.aliases, candidate.name, candidate.plural]) {
      const lower = key.toLowerCase();
      const score = distance(folded, lower);
      if (score > limit) continue;
      const prefix = commonPrefix(folded, lower);
      const exact = distance(unit, key);
      if (
        !best ||
        score < best.score ||
        (score === best.score && (prefix > best.prefix || (prefix === best.prefix && exact < best.exact)))
      ) {
        best = { key, score, prefix, exact };
      }
    }
  }
  return best ? [best.key] : [];
};

const hint = (unit: string): string => {
  const options = suggest(unit);
  if (options.length === 0) return '';
  if (options.length === 1) return ` Did you mean ${JSON.stringify(options[0])}?`;
  const list = options.map((key) => `${JSON.stringify(key)} (${EXACT.get(key)?.plural ?? key})`);
  return ` Did you mean ${list.slice(0, -1).join(', ')} or ${list[list.length - 1] ?? ''}?`;
};

export const findUnit = (unit: unknown): ResolvedUnit => {
  if (typeof unit !== 'string') {
    throw new MetricError('UNKNOWN_UNIT', `Expected a unit name, got ${show(unit)}.`);
  }
  const found = lookup(unit);
  if (found) return found;
  throw new MetricError('UNKNOWN_UNIT', `Unknown unit ${JSON.stringify(unit)}.${hint(unit)}`);
};

export const unitsIn = (dimension: Dimension): readonly ResolvedUnit[] => BY_DIMENSION.get(dimension) ?? [];

export const info = (unit: ResolvedUnit): UnitInfo =>
  Object.freeze({
    symbol: unit.symbol as UnitSymbol,
    name: unit.name,
    plural: unit.plural,
    dimension: unit.dimension,
    system: unit.system,
    aliases: unit.aliases,
    ...(unit.note === undefined ? {} : { note: unit.note }),
  });

/** The 13 dimension names. */
export const dimensions = (): Dimension[] => [...DIMENSIONS];

/** Every unit, or the units of one dimension, in table order. */
export function units(): UnitInfo[];
export function units<D extends Dimension>(dimension: D): UnitInfo<D>[];
export function units(dimension?: Dimension): UnitInfo[] {
  if (dimension === undefined) return ALL.map(info);
  const list = BY_DIMENSION.get(dimension);
  if (!list) {
    throw new MetricError(
      'UNKNOWN_DIMENSION',
      `Unknown dimension ${show(dimension)}. Expected one of: ${DIMENSIONS.join(', ')}.`,
    );
  }
  return list.map(info);
}

/** Look up a unit by symbol, alias, name or plural. Returns undefined if unknown. */
export function describe<const K extends UnitKey>(unit: K): UnitInfo<DimensionOf<K>>;
export function describe(unit: string): UnitInfo | undefined;
export function describe(unit: string): UnitInfo | undefined {
  const found = typeof unit === 'string' ? lookup(unit) : undefined;
  return found && info(found);
}

/** Type guard for unit strings that come from users or config. */
export const isUnit = (unit: string): unit is UnitKey => typeof unit === 'string' && lookup(unit) !== undefined;
