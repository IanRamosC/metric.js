import { MetricError, show } from './errors.js';
import { create } from './quantity.js';
import { findUnit } from './registry.js';
import type { FluentQuantity } from './types.js';
import { NUMBER_SOURCE, toNumber } from './value.js';

const QUANTITY = new RegExp(`^\\s*(${NUMBER_SOURCE})\\s*(.*?)\\s*$`);
/** `1/2 cup`, `1 1/2 cups`, `-3/4 in` */
const VULGAR: Record<string, string> = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
/** `1½` and `½` become `1 1/2` and `1/2`. */
const spellOut = (input: string): string =>
  input.replace(/(\d?)\s*([½⅓⅔¼¾⅛⅜⅝⅞])/u, (_, whole: string, glyph: string) => `${whole ? `${whole} ` : ''}${VULGAR[glyph] ?? glyph}`);
const FRACTION = /^\s*([-+]?)(?:(\d+)\s+)?(\d+)\/(\d+)\s*(.*?)\s*$/;

/** Read a quantity from text such as `5 km`, `-3.5e2 °C`, `2.5 kilometers` or `1 1/2 cups`. */
export const parse = (input: string): FluentQuantity => {
  if (typeof input !== 'string') {
    throw new MetricError('INVALID_VALUE', `Expected a string such as "5 km", got ${show(input)}.`);
  }
  if (input.includes(',')) {
    throw new MetricError('PARSE_ERROR', `Cannot parse ${show(input)}: thousands separators and decimal commas are not supported.`);
  }
  const invalid = () =>
    new MetricError('PARSE_ERROR', `Cannot parse ${show(input)}: expected a number followed by a unit, such as "5 km".`);
  const fraction = FRACTION.exec(spellOut(input));
  if (fraction) {
    const [, sign, whole = '0', numerator = '', denominator = '', unit] = fraction;
    if (Number(denominator) === 0 || !unit) throw invalid();
    const value = (Number(whole) + Number(numerator) / Number(denominator)) * (sign === '-' ? -1 : 1);
    return create(toNumber(value), findUnit(unit)) as FluentQuantity;
  }
  const [, number, unit] = QUANTITY.exec(input) ?? [];
  if (number === undefined || !unit || /^[-+\d/.]/.test(unit)) throw invalid();
  return create(toNumber(number), findUnit(unit)) as FluentQuantity;
};
