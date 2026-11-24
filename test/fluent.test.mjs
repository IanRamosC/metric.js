import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import metric, { convert, units } from '../dist/index.mjs';

// Every 1.x helper and to-method name, so none can disappear by accident.
const V1_HELPERS = [
  'lightyears', 'kilometers', 'hectometers', 'decameters', 'meters', 'decimeters', 'centimeters',
  'millimeters', 'micrometers', 'nanometers', 'miles', 'nauticalMiles', 'inches', 'feets', 'yards',
  'squareKilometers', 'squareMeters', 'squareMiles', 'squareYards', 'squareFoots', 'squareInches',
  'hectares', 'acres', 'years', 'weeks', 'days', 'hours', 'minutes', 'seconds', 'deciseconds',
  'centiseconds', 'milliseconds', 'microseconds', 'nanoseconds', 'kelvin', 'fahrenheit', 'celsius',
  'longtons', 'tonnes', 'kilograms', 'hectograms', 'decagrams', 'grams', 'decigrams', 'centigrams',
  'milligrams', 'micrograms', 'nanograms', 'stones', 'pounds', 'ounces', 'milesPerHour',
  'kilometersPerHour', 'footsPerSecond', 'metersPerSecond', 'knot', 'degrees', 'radians',
];
const V1_TO_METHODS = {
  kilometers: ['toLightyears', 'toKilometers', 'toHectometers', 'toDecameters', 'toMeters', 'toDecimeters',
    'toCentimeters', 'toMillimimeters', 'toMicrometers', 'toNanometers', 'toMiles', 'toNauticalMiles',
    'toInches', 'toFeets', 'toYards'],
  squareMeters: ['toSquareKilometers', 'toSquareMeters', 'toSquareMiles', 'toSquareYards', 'toSquareFoots',
    'toSquareInches', 'toHectares', 'toAcres'],
  seconds: ['toYears', 'toWeeks', 'toDays', 'toHours', 'toMinutes', 'toSeconds', 'toDeciseconds',
    'toCentiseconds', 'toMilliseconds', 'toMicroseconds', 'toNanoseconds'],
  celsius: ['toKelvin', 'toFahrenheit', 'toCelsius'],
  grams: ['toLongtons', 'toTonnes', 'toKilograms', 'toHectograms', 'toDecagrams', 'toGrams', 'toDecigrams',
    'toCentigrams', 'toMillimigrams', 'toMicrograms', 'toNanograms', 'toStones', 'toPounds', 'toOunces'],
  metersPerSecond: ['toMilesPerHour', 'toKilometersPerHour', 'toFootsPerSecond', 'toMetersPerSeconds', 'toKnot'],
  degrees: ['toDegrees', 'toRadians'],
};

describe('fluent API', () => {
  it('converts with helpers and to-methods', () => {
    assert.equal(metric.kilometers(5).toMiles(), 3.10685596118667);
    assert.equal(metric.kilometers(5).to('mi'), 3.10685596118667);
    assert.equal(metric.celsius(100).toFahrenheit(), 212);
    assert.equal(metric.gibibytes(1).toMebibytes(), 1024);
    assert.equal(metric.poundsPerSquareInch(1).toKilopascals(), 6.89475729316836);
  });

  it('gives quantities from convert() the same to-methods', () => {
    assert.equal(convert(1, 'mi').toFeet(), 5280);
    assert.equal(convert(1500, 'm').toBest().toMeters(), 1500);
  });

  it('keeps to-methods within a dimension', () => {
    assert.equal(metric.kilometers(1).toKilograms, undefined);
  });

  it('works when destructured', () => {
    const { meters } = metric;
    assert.equal(meters(2).toCentimeters(), 200);
  });

  it('has one helper per unit, none clashing with the API', () => {
    const helpers = Object.keys(metric).filter((key) => typeof metric[key] === 'function' && /^[a-z]/.test(key) && !['convert', 'parse', 'units', 'dimensions', 'describe', 'isUnit'].includes(key));
    assert.equal(helpers.length, units().length);
  });

  it('no longer exposes internal state', () => {
    assert.equal(metric.value, undefined);
    assert.equal(metric.setValue, undefined);
  });
});

describe('1.x names', () => {
  it('still exist', () => {
    for (const name of V1_HELPERS) assert.equal(typeof metric[name], 'function', name);
    for (const [helper, methods] of Object.entries(V1_TO_METHODS)) {
      const quantity = metric[helper](1);
      for (const method of methods) assert.equal(typeof quantity[method], 'function', `${helper}().${method}`);
    }
  });

  it('are not enumerable', () => {
    for (const name of ['feets', 'lightyears', 'knot']) assert.ok(!Object.keys(metric).includes(name));
    assert.ok(!Object.keys(Object.getPrototypeOf(metric.meters(1))).includes('toFeets'));
  });

  it('warn once per name', () => {
    const warn = mock.method(console, 'warn', () => {});
    try {
      assert.equal(metric.squareFoots(1).toSquareInches(), 144);
      assert.equal(metric.squareFoots(2).toSquareInches(), 288);
      assert.equal(warn.mock.callCount(), 1);
      assert.equal(
        warn.mock.calls[0].arguments[0],
        'metricjs: "squareFoots" is deprecated, use "squareFeet". It will be removed in 3.0.',
      );
      metric.meters(1).toMetersPerSeconds?.();
      metric.metersPerSecond(1).toMetersPerSeconds();
      metric.metersPerSecond(1).toMetersPerSeconds();
      assert.equal(warn.mock.callCount(), 2);
    } finally {
      warn.mock.restore();
    }
  });
});
