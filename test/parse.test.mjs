import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../dist/index.mjs';

const parts = (quantity) => [quantity.value, quantity.unit];

describe('parse', () => {
  it('reads a number and a unit', () => {
    assert.deepEqual(parts(parse('5 km')), [5, 'km']);
    assert.deepEqual(parts(parse('5km')), [5, 'km']);
    assert.deepEqual(parts(parse('  -3.5e2 °C ')), [-350, '°C']);
    assert.deepEqual(parts(parse('2.5 Kilometers')), [2.5, 'km']);
    assert.deepEqual(parts(parse('10 ft²')), [10, 'ft²']);
    assert.deepEqual(parts(parse('60 m/s')), [60, 'm/s']);
    assert.deepEqual(parts(parse('.5 degrees Celsius')), [0.5, '°C']);
  });

  it('returns a quantity that converts', () => {
    assert.equal(parse('1 mi').to('km'), 1.609344);
  });

  it('rejects thousands separators', () => {
    assert.throws(() => parse('1,000 m'), { code: 'PARSE_ERROR', message: /thousands separators/ });
  });

  it('rejects fractions and spaced digits as parse errors', () => {
    assert.throws(() => parse('1/2 cup'), { code: 'PARSE_ERROR' });
    assert.throws(() => parse('1 000 m'), { code: 'PARSE_ERROR' });
  });

  it('needs both a number and a unit', () => {
    assert.throws(() => parse('km'), { code: 'PARSE_ERROR' });
    assert.throws(() => parse('5'), { code: 'PARSE_ERROR' });
    assert.throws(() => parse(''), { code: 'PARSE_ERROR' });
  });

  it('reports unknown units with a hint', () => {
    assert.throws(() => parse('5 kms'), { code: 'UNKNOWN_UNIT', message: 'Unknown unit "kms". Did you mean "km"?' });
  });

  it('only accepts strings', () => {
    assert.throws(() => parse(5), { code: 'INVALID_VALUE' });
  });
});
