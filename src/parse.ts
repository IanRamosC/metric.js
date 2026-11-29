import { MetricError, show } from './errors.js';
import { create } from './quantity.js';
import { findUnit } from './registry.js';
import type { FluentQuantity } from './types.js';
import { NUMBER_SOURCE, toNumber } from './value.js';

const QUANTITY = new RegExp(`^\\s*(${NUMBER_SOURCE})\\s*(.*?)\\s*$`);

/** Read a quantity from text such as `5 km`, `-3.5e2 °C` or `2.5 kilometers`. */
export const parse = (input: string): FluentQuantity => {
  if (typeof input !== 'string') {
    throw new MetricError('INVALID_VALUE', `Expected a string such as "5 km", got ${show(input)}.`);
  }
  if (input.includes(',')) {
    throw new MetricError('PARSE_ERROR', `Cannot parse ${show(input)}: thousands separators and decimal commas are not supported.`);
  }
  const match = QUANTITY.exec(input);
  const [, number, unit] = match ?? [];
  if (number === undefined || !unit || /^[\d/.]/.test(unit)) {
    throw new MetricError('PARSE_ERROR', `Cannot parse ${show(input)}: expected a number followed by a unit, such as "5 km".`);
  }
  return create(toNumber(number), findUnit(unit)) as FluentQuantity;
};
