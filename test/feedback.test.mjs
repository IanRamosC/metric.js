// Fixes from beta.0 testing.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import metric, { convert, parse, isUnit } from '../dist/index.mjs';

const best = (quantity) => String(quantity);

describe('numeric use of a quantity', () => {
  it('throws instead of comparing strings', () => {
    assert.throws(() => convert(10, 'km') > convert(9, 'km'), { name: 'MetricError', code: 'INVALID_VALUE', message: /a\.to\('km'\) > b\.to\('km'\)/ });
    assert.throws(() => convert(1, 'km') * 2, { code: 'INVALID_VALUE' });
    assert.throws(() => +metric.meters(5), { code: 'INVALID_VALUE' });
    assert.throws(() => Math.max(convert(1, 'km')), { code: 'INVALID_VALUE' });
  });

  it('still works as a string', () => {
    assert.equal(`${convert(1.5, 'km')}`, '1.5 km');
    assert.equal('Distance: ' + convert(1.5, 'km'), 'Distance: 1.5 km');
    assert.equal(String(convert(1.5, 'km')), '1.5 km');
    assert.equal(JSON.stringify({ q: convert(1.5, 'km') }), '{"q":{"value":1.5,"unit":"km","dimension":"length"}}');
  });
});

describe('format performance', () => {
  it('reuses formatters', () => {
    const quantity = convert(1234.5678, 'm');
    quantity.format();
    const start = performance.now();
    for (let i = 0; i < 20000; i++) quantity.format({ style: i % 2 ? 'long' : 'short' });
    const perCall = ((performance.now() - start) / 20000) * 1000;
    assert.ok(perCall < 10, `format took ${perCall.toFixed(1)} µs per call`);
  });

  it('still validates locales every time', () => {
    assert.throws(() => convert(1, 'm').format({ locale: 'not a locale!' }), { code: 'INVALID_VALUE' });
    assert.throws(() => convert(1, 'm').format({ locale: 'not a locale!' }), { code: 'INVALID_VALUE' });
  });
});

describe('small values', () => {
  it('shows significant digits instead of 0 by default', () => {
    assert.equal(convert(1e-12, 'm').toBest().format(), '0.001 nm');
    assert.equal(convert(0.004, 'm').format(), '0.004 m');
    assert.equal(convert(0.000123456, 'm').format(), '0.00012 m');
    assert.equal(convert(0.004, 'm').format({ style: 'long' }), '0.004 meters');
  });

  it('respects explicit digits', () => {
    assert.equal(convert(0.004, 'm').format({ digits: 2 }), '0 m');
    assert.equal(convert(-0.004, 'm').format({ digits: 2 }), '0 m');
  });
});

describe('toBest with pints, quarts and gallons', () => {
  it('uses quarts and pints in US units', () => {
    assert.equal(best(convert(1, 'L').toBest({ system: 'us' })), '1.06 qt');
    assert.equal(best(convert(3, 'pt').toBest()), '1.5 qt');
    assert.equal(best(convert(2, 'cup').toBest()), '1 pt');
    assert.equal(best(convert(3, 'cup').toBest()), '1.5 pt');
    assert.equal(best(convert(48, 'tsp').toBest()), '1 cup');
    assert.equal(best(convert(10, 'qt').toBest()), '2.5 gal');
  });

  it('uses imperial pints and gallons', () => {
    assert.equal(best(convert(1, 'L').toBest({ system: 'imperial' })), '1.76 imp-pt');
  });
});

describe('more spellings', () => {
  const cases = [
    ['1 fl oz', 'fl-oz'], ['1 FL OZ', 'fl-oz'], ['10 sq ft', 'ft²'], ['10 sq in', 'in²'], ['1 sq mi', 'mi²'],
    ['1 sq yd', 'yd²'], ['5 sq m', 'm²'], ['5 sq km', 'km²'], ['2 hrs', 'h'], ['30 mins', 'min'],
    ['10 secs', 's'], ['3 yrs', 'yr'], ['2 wks', 'wk'], ['5 m^2', 'm²'], ['5 ft^2', 'ft²'],
    ['5 cm^3', 'mL'], ['5 m^3', 'm³'], ['37.5° C', '°C'], ['98.6 ° F', '°F'], ['60 km / h', 'km/h'],
  ];
  for (const [input, unit] of cases) {
    it(`parses ${input}`, () => assert.equal(parse(input).unit, unit));
  }

  it('accepts them in convert and isUnit too', () => {
    assert.equal(convert(1, 'fl oz').to('mL'), 29.5735295625);
    assert.equal(convert(1, 'm^2').unit, 'm²');
    assert.equal(isUnit('sq ft'), true);
    assert.equal(isUnit('° C'), true);
  });

  it('parses fractions', () => {
    assert.equal(parse('1/2 cup').value, 0.5);
    assert.equal(parse('1 1/2 cups').value, 1.5);
    assert.equal(parse('-3/4 in').value, -0.75);
    assert.equal(parse(' 3/8in ').value, 0.375);
    assert.equal(parse('1/3 cup').value, 1 / 3);
  });

  it('rejects broken fractions', () => {
    for (const input of ['1/0 cup', '1/ cup', '/2 cup', '1 /2 cup', '1.5/2 cup', '1 -1/2 cup']) {
      assert.throws(() => parse(input), { code: 'PARSE_ERROR' }, input);
    }
  });
});

describe('suggestions', () => {
  it('prefers units that start the same way', () => {
    assert.throws(() => convert(1, 'kmm'), { message: 'Unknown unit "kmm". Did you mean "km"?' });
  });

  it('lists every unit that differs only in case, bytes first', () => {
    assert.throws(() => parse('20 mb'), { message: 'Unknown unit "mb". Did you mean "MB" (megabytes) or "Mb" (megabits)?' });
    assert.throws(() => convert(1, 'gb'), { message: 'Unknown unit "gb". Did you mean "GB" (gigabytes) or "Gb" (gigabits)?' });
    assert.throws(() => convert(1, 'KG'), { message: 'Unknown unit "KG". Did you mean "kg"?' });
  });
});

describe('beta.1 feedback', () => {
  it('parses unicode fractions', () => {
    assert.equal(parse('½ cup').value, 0.5);
    assert.equal(parse('1½ cups').value, 1.5);
    assert.equal(parse('2 ¾ in').value, 2.75);
    assert.equal(parse('-⅛ in').value, -0.125);
    assert.equal(parse('⅓ cup').value, 1 / 3);
  });

  it('parses degrees written out', () => {
    for (const input of ['72 degrees F', '72 degree F', '72 deg F', '72 Degrees f']) assert.equal(parse(input).unit, '°F', input);
    assert.equal(parse('20 degrees C').unit, '°C');
    assert.equal(parse('20 deg C').unit, '°C');
  });

  it('uses scientific notation for very small values', () => {
    assert.equal(convert(1e-20, 'm').format(), '1e-20 m');
    assert.equal(convert(-1.234e-9, 'm').format(), '-1.2e-9 m');
    assert.equal(convert(1.5e-7, 'm').format({ locale: 'de-DE' }), '1,5e-7 m');
    assert.equal(parse(convert(1.5e-7, 'm').format()).value, 1.5e-7);
    assert.equal(convert(1e-20, 'm').format({ style: 'long' }), '1e-20 meters');
    assert.equal(convert(0.00012, 'm').format(), '0.00012 m');
    assert.equal(convert(1e-20, 'm').format({ digits: 2 }), '0 m');
  });
});
