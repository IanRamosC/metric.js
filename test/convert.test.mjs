import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { convert } from '../dist/index.mjs';

const code = (expected) => (error) => {
  assert.equal(error.name, 'MetricError');
  assert.equal(error.code, expected);
  return true;
};

describe('convert', () => {
  it('converts linear units exactly (15 significant digits)', () => {
    assert.equal(convert(1.1, 'm').to('cm'), 110);
    assert.equal(convert(42.195, 'km').to('mi'), 26.2187574564543);
    assert.equal(convert(1, 'ly').to('m'), 9460730472580800);
    assert.equal(convert(1, 'ft').to('in'), 12);
    assert.equal(convert(1, 'kn').to('mph'), 1.15077944802354);
    assert.equal(convert(1, 'GiB').to('MiB'), 1024);
    assert.equal(convert(1, 'kWh').to('J'), 3600000);
    assert.equal(convert(1, 'atm').to('Torr'), 760);
    assert.equal(convert(180, 'deg').to('rad'), 3.14159265358979);
    assert.equal(convert(1, 'turn').to('deg'), 360);
    assert.equal(convert(1, 'mi²').to('ac'), 640);
    assert.equal(convert(1, 'lb').to('oz'), 16);
  });

  it('accepts names, plurals and aliases', () => {
    assert.equal(convert(2, 'kilometers').to('meter'), 2000);
    assert.equal(convert(1, 'sqft').to('in2'), 144);
    assert.equal(convert(100, 'celsius').to('fahrenheit'), 212);
    assert.equal(convert(1, ' km ').to('m'), 1000);
  });

  for (const [value, from, to, expected] of [
    [100, '°C', '°F', 212], [212, 'F', 'C', 100], [0, 'C', 'F', 32], [32, 'F', 'C', 0],
    [-40, 'C', 'F', -40], [-459.67, 'F', 'K', 0], [0, 'K', 'F', -459.67], [491.67, 'R', 'C', 0],
    [37, 'C', 'F', 98.6], [98.6, 'F', 'C', 37], [300, 'K', 'C', 26.85], [451, 'F', 'C', 232.7777777778],
  ]) {
    it(`converts ${value} ${from} to ${expected} ${to}`, () => {
      assert.equal(convert(value, from).to(to), expected);
    });
  }

  it('returns the input unchanged for the same unit', () => {
    assert.equal(convert(1e-20, 'C').to('°C'), 1e-20);
  });

  it('returns an immutable Quantity from as()', () => {
    const quantity = convert('5', 'km').as('m');
    assert.equal(quantity.value, 5000);
    assert.equal(quantity.unit, 'm');
    assert.equal(quantity.dimension, 'length');
    assert.ok(Object.isFrozen(quantity));
  });

  it('keeps quantities independent', () => {
    const a = convert(5, 'm');
    convert(1, 'km');
    assert.equal(a.to('cm'), 500);
  });

  it('rejects units of another dimension', () => {
    assert.throws(() => convert(1, 'km').to('kg'), code('INCOMPATIBLE_UNITS'));
    assert.throws(() => convert(1, 'km').to('kg'), { message: 'Cannot convert "km" (length) to "kg" (mass).' });
  });

  it('throws instead of returning Infinity', () => {
    assert.throws(() => convert(1e306, 'km').to('m'), code('OUT_OF_RANGE'));
  });

  it('does not overflow when the result fits', () => {
    assert.equal(convert(1e300, 'ly').to('au'), 6.32410770842663e304);
    assert.equal(convert(1e300, 'F').to('C'), 5.55555555555556e299);
  });

  it('accepts British spellings and word aliases in any case', () => {
    assert.equal(convert(1, 'kilometres').to('metres'), 1000);
    assert.equal(convert(2, 'Litres').to('millilitre'), 2000);
    assert.equal(convert(100, 'CELSIUS').to('Fahrenheit'), 212);
    assert.equal(convert(1, 'SQFT').to('sqin'), 144);
  });

  it('does not guess from one character', () => {
    assert.throws(() => convert(1, 'x'), { message: 'Unknown unit "x".' });
    assert.throws(() => convert(1, ''), { message: 'Unknown unit "".' });
  });

  it('suggests a close unit', () => {
    assert.throws(() => convert(1, 'mb'), { code: 'UNKNOWN_UNIT', message: 'Unknown unit "mb". Did you mean "MB" (megabytes) or "Mb" (megabits)?' });
    assert.throws(() => convert(1, 'kms'), { message: 'Unknown unit "kms". Did you mean "km"?' });
    assert.throws(() => convert(1, 'parsec'), { message: 'Unknown unit "parsec".' });
    assert.throws(() => convert(1, 5), code('UNKNOWN_UNIT'));
  });
});

describe('input values', () => {
  for (const [input, expected] of [[5, 5], ['5', 5], [' 5 ', 5], ['1e3', 1000], ['-.5', -0.5], ['+2.', 2]]) {
    it(`accepts ${JSON.stringify(input)}`, () => {
      assert.equal(convert(input, 'm').value, expected);
    });
  }

  it('normalizes -0 to 0', () => {
    assert.ok(Object.is(convert(-0, 'm').value, 0));
    assert.ok(Object.is(convert(-0, 'm').to('cm'), 0));
  });

  for (const input of [null, undefined, true, '', ' ', '0x10', '1_000', '1,5', 'abc', NaN, Infinity, -Infinity, 10n, {}, [], [5]]) {
    it(`rejects ${typeof input === 'bigint' ? '10n' : JSON.stringify(input) ?? String(input)}`, () => {
      assert.throws(() => convert(input, 'm'), code('INVALID_VALUE'));
    });
  }

  it('describes the bad value', () => {
    assert.throws(() => convert(null, 'm'), { message: 'Expected a finite number or numeric string, got null.' });
    assert.throws(() => convert('0x10', 'm'), { message: 'Expected a finite number or numeric string, got "0x10".' });
    assert.throws(() => convert(true, 'm'), { message: 'Expected a finite number or numeric string, got boolean.' });
  });
});
