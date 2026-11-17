export type ErrorCode =
  | 'INVALID_VALUE'
  | 'UNKNOWN_UNIT'
  | 'UNKNOWN_DIMENSION'
  | 'INCOMPATIBLE_UNITS'
  | 'OUT_OF_RANGE'
  | 'PARSE_ERROR';

/** The only error type metricjs throws. Check `code` rather than the message. */
export class MetricError extends Error {
  override readonly name = 'MetricError';
  readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}

/** Short description of a value for error messages. */
export const show = (value: unknown): string => {
  if (typeof value === 'string' || value === null) return JSON.stringify(value);
  if (typeof value === 'number') return String(value);
  return typeof value;
};
