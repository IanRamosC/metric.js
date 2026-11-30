// Type-level tests: compiled with `npm run test:types`, never executed.
// Imports resolve to the built declarations through the package's own "exports".
// Every @ts-expect-error must be needed, or tsc fails.
import metric, { convert, describe, isUnit, parse, units, version, type Dimension, type FluentQuantity, type UnitInfo, type UnitKey, type UnitOf } from 'metricjs';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const assertType = <T extends true>(): T => true as T;

// convert().to() returns a number
const miles: number = convert(1, 'km').to('mi');
// names, plurals and aliases are accepted
convert(1, 'kilometers').to('meter');
convert(1, 'sqft').to('in2');

// @ts-expect-error: kg is not a length
convert(1, 'km').to('kg');
// @ts-expect-error: unknown unit
convert(1, 'kms');
// @ts-expect-error: a value must be a number or string
convert(true, 'km');

// the dimension is inferred as a literal
const km = convert(1, 'km');
assertType<Equal<typeof km.dimension, 'length'>>();
assertType<Equal<ReturnType<typeof units>[number]['dimension'], Dimension>>();

// fluent helpers and to-methods
const feet: number = metric.miles(1).toFeet();
metric.celsius(100).toFahrenheit();
convert(5, 'km').toMiles();
convert(5, 'km').as('m').toCentimeters();
convert(1500, 'm').toBest().toKilometers();
// @ts-expect-error: no cross-dimension to-methods
metric.kilometers(1).toKilograms();
// @ts-expect-error: no such helper
metric.kilometres(1);

// deprecated names still type-check
metric.feets(3).toYards();
metric.kilometers(1).toMillimimeters();

// toBest options are limited to the dimension
convert(1, 'm').toBest({ units: ['km', 'mi'] });
// @ts-expect-error: kg is not a length
convert(1, 'm').toBest({ units: ['kg'] });
convert(1, 'm').toBest({ system: 'imperial' });

// strings from outside: narrow with isUnit
declare const input: string;
if (isUnit(input)) convert(1, input);

// parse returns some dimension
const parsed: FluentQuantity = parse('5 km');
const value: number = parsed.value;

// describe() of a known unit is typed; of any string it may be undefined
const kmInfo = describe('km');
assertType<Equal<typeof kmInfo.dimension, 'length'>>();
declare const someString: string;
const info = describe(someString);
// @ts-expect-error: possibly undefined
void info.symbol;

// symbols are typed, so they can be passed back in
const fromTable = units('mass')[0];
if (fromTable) convert(1, fromTable.symbol).to('kg');
assertType<Equal<typeof fromTable, UnitInfo<'mass'> | undefined>>();
const km2 = convert(1, 'km');
convert(5, 'mi').to(km2.unit);
// @ts-expect-error: a mass symbol is not a length
convert(5, 'mi').to(convert(1, 'kg').unit);

// British spellings
convert(1, 'kilometres').to('millimetres');
convert(1, 'litre').to('millilitres');
convert(1, 'metres per second').to('km/h');
// @ts-expect-error: not a unit
convert(1, 'kilometrez');

// widening: a specific quantity fits where any quantity is expected
const takesAny = (q: FluentQuantity): string => q.format();
takesAny(convert(1, 'km'));
takesAny(metric.celsius(3));
const mixed: FluentQuantity[] = [convert(1, 'km'), convert(1, 'kg')];
const narrowed = parse('5 km');
if (narrowed.dimension === 'length') narrowed.to('m');

// declarations that use metricjs types can be emitted (no "cannot be named")
export const exported1 = metric.kilometers(5);
export const exported2 = convert(5, 'km').as('mi');
export const exported3 = parse('5 km');
export const exported4 = units('length');
export const exported5 = metric;
void mixed;

void miles;
void feet;
void value;
void version;

// Quantities of an unknown dimension (from parse() or isUnit()) still convert;
// the dimension is checked at runtime.
const cups: number = parse('2.5 cups').to('mL');
parse('5 km').as('mi').format();
declare const from: string;
declare const into: string;
if (isUnit(from) && isUnit(into)) convert(1, from).to(into);
const anyQuantity: FluentQuantity = convert(1, 'km');
anyQuantity.toBest().format();
// @ts-expect-error: still has to be a known unit
parse('5 km').to('kms');
// @ts-expect-error: to-methods need a known dimension
parse('5 km').toMiles();

// a parameter typed as one dimension's units
const toMeters = (value: number, unit: UnitKey<'length'>): number => convert(value, unit).to('m');
toMeters(1, 'mi');
// @ts-expect-error: not a length unit
toMeters(1, 'kg');
void cups;

// Wrong units name the problem in the parameter type
assertType<Equal<UnitOf<'length', 'kg'>, 'kg is not a unit of length'>>();
assertType<Equal<UnitOf<'length', 'km'>, 'km'>>();
assertType<Equal<UnitOf<Dimension, 'nope'>, 'nope is not a known unit'>>();
convert(1, 'km').as('mi');
convert(1, 'km').to('kilometres');
parse('1 km').to('kg');
// @ts-expect-error: mass unit
convert(1, 'km').as('kg');
// @ts-expect-error: unknown unit for a parsed quantity
parse('1 km').to('nope');

// convert() and toBest({ units }) name the problem too
convert(1, 'km').toBest({ units: ['m', 'mi', 'kilometres'] });
const bestUnits: readonly UnitKey<'length'>[] = ['m', 'km'];
convert(1, 'km').toBest({ units: bestUnits });
// @ts-expect-error: unknown unit
convert(1, 'kmm');
// @ts-expect-error: mass unit in a length toBest
convert(1, 'km').toBest({ units: ['m', 'kg'] });
const fromUser: string = 'km';
// @ts-expect-error: plain strings need isUnit() first
convert(1, fromUser);
if (isUnit(fromUser)) convert(1, fromUser);
