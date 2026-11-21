import { MetricError, show } from './errors.js';

const NUMBER = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/;

/** Plain decimal numbers only: no hex, separators, booleans or empty strings. */
export const NUMBER_SOURCE = NUMBER.source.slice(1, -1);

/** Accepts finite numbers and plain decimal strings; everything else throws INVALID_VALUE. */
export const toNumber = (value: unknown): number => {
  let result: number | undefined;
  if (typeof value === 'number') result = value;
  else if (typeof value === 'string' && NUMBER.test(value.trim())) result = Number(value.trim());

  if (result === undefined || !Number.isFinite(result)) {
    throw new MetricError('INVALID_VALUE', `Expected a finite number or numeric string, got ${show(value)}.`);
  }
  return result + 0; // -0 becomes 0
};
