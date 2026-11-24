import { LEGACY_HELPERS, LEGACY_TO_METHODS, warnOnce } from './legacy.js';
import { CLASSES, convertValue, create, unitOf, type Quantity } from './quantity.js';
import { dimensions, unitsIn } from './registry.js';
import { toNumber } from './value.js';

const capitalize = (name: string): string => name.charAt(0).toUpperCase() + name.slice(1);

type HelperFn = (value: number | string) => Quantity;

/** `metric.kilometers(5)` and friends, generated from the unit tables. */
export const helpers: Record<string, HelperFn> = {};

const hidden = (target: object, name: string, value: unknown): void => {
  Object.defineProperty(target, name, { value, writable: true, configurable: true, enumerable: false });
};

for (const dimension of dimensions()) {
  const prototype = (CLASSES.get(dimension) as { prototype: object }).prototype;
  for (const unit of unitsIn(dimension)) {
    helpers[unit.helper] = (value) => create(toNumber(value), unit);
    hidden(prototype, `to${capitalize(unit.helper)}`, function (this: Quantity) {
      return convertValue(this.value, unitOf(this), unit);
    });
  }
  for (const [old, replacement] of Object.entries(LEGACY_TO_METHODS)) {
    if (!(replacement in prototype)) continue;
    hidden(prototype, old, function (this: Record<string, () => number>) {
      warnOnce(old, replacement);
      return (this[replacement] as () => number)();
    });
  }
}

/** Adds the deprecated 1.x helper names to `target`, non-enumerable. */
export const addLegacyHelpers = (target: object): void => {
  for (const [old, replacement] of Object.entries(LEGACY_HELPERS)) {
    const helper = helpers[replacement] as HelperFn;
    hidden(target, old, (value: number | string) => {
      warnOnce(old, replacement);
      return helper(value);
    });
  }
};
