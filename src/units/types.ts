/**
 * Measurement system or unit family. `toBest()` only picks units from the
 * same system as the source unit; `other` units are left as they are.
 */
export type System = 'metric' | 'imperial' | 'us' | 'iec' | 'bit' | 'other';

export interface UnitDef {
  /** Canonical symbol, e.g. `km`, `°C`, `ft²`. Case-sensitive. */
  readonly symbol: string;
  readonly name: string;
  /** Defaults to the name plus "s". */
  readonly plural?: string;
  /** Name of the fluent helper, e.g. `metric.kilometers(5)`. Defaults to the plural in camelCase. */
  readonly helper?: string;
  /** How many base units one of this unit is worth. */
  readonly factor: number;
  /** For affine units (temperature): base = (value + offset) * factor. */
  readonly offset?: number;
  readonly system: System;
  /** Candidate for `toBest()`. */
  readonly best?: boolean;
  /** Extra case-sensitive spellings, e.g. `km2` for `km²`. */
  readonly aliases?: readonly string[];
  readonly note?: string;
}
