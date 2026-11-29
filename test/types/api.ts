// Type-level tests: compiled with `npm run test:types`, never executed.
// Imports resolve to the built declarations through the package's own "exports".
// Every @ts-expect-error must be needed, or tsc fails.
import metric, { convert, describe, isUnit, parse, units, version, type Dimension, type FluentQuantity, type UnitKey } from 'metricjs';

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

// describe may return undefined
const info = describe('km');
// @ts-expect-error: possibly undefined
void info.symbol;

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
