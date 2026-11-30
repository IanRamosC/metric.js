import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { convert } from '../dist/index.mjs';

const best = (quantity) => [quantity.value, quantity.unit];

describe('toBest', () => {
  it('picks the largest unit with a value of at least 1', () => {
    assert.deepEqual(best(convert(1500, 'm').toBest()), [1.5, 'km']);
    assert.deepEqual(best(convert(0.5, 'm').toBest()), [50, 'cm']);
    assert.deepEqual(best(convert(90, 'min').toBest()), [1.5, 'h']);
  });

  it('handles negatives and zero', () => {
    assert.deepEqual(best(convert(-1500, 'm').toBest()), [-1.5, 'km']);
    assert.deepEqual(best(convert(0, 'm').toBest()), [0, 'm']);
  });

  it('falls back to the smallest unit for tiny values', () => {
    assert.deepEqual(best(convert(1e-12, 'm').toBest()), [0.001, 'nm']);
  });

  it('stays in the source system', () => {
    assert.deepEqual(best(convert(30, 'in').toBest()), [2.5, 'ft']);
    assert.deepEqual(best(convert(1536, 'KiB').toBest()), [1.5, 'MiB']);
    assert.deepEqual(best(convert(1e9, 'b').toBest()), [1, 'Gb']);
    assert.deepEqual(best(convert(48, 'tsp').toBest()), [1, 'cup']);
  });

  it('leaves units outside a system, or without candidates in it, unchanged', () => {
    for (const [value, unit] of [[5, 'nmi'], [32, 'psi'], [30, 'inHg'], [10000, 'BTU'], [200, 'hp'], [100, 'in³'], [2000, 'kcal'], [3000, 'rpm']]) {
      assert.deepEqual(best(convert(value, unit).toBest()), [value, unit]);
    }
  });

  it('falls back from us to imperial where there are no US-only units', () => {
    assert.deepEqual(best(convert(5, 'km').toBest({ system: 'us' })), [3.10685596118667, 'mi']);
    assert.deepEqual(best(convert(2, 'short-ton').toBest()), [4000, 'lb']);
  });

  it('rejects an unknown system', () => {
    assert.throws(() => convert(1, 'm').toBest({ system: 'SI' }), { code: 'INVALID_VALUE' });
  });

  it('returns the same quantity when there are no candidates', () => {
    const hot = convert(100, '°C');
    assert.equal(hot.toBest(), hot);
    const fast = convert(10, 'km/h');
    assert.equal(fast.toBest(), fast);
  });

  it('accepts a system or an explicit list of units', () => {
    assert.deepEqual(best(convert(1500, 'm').toBest({ system: 'imperial' })), [4921.25984251968, 'ft']);
    assert.deepEqual(best(convert(1500, 'm').toBest({ units: ['m', 'mi'] })), [1500, 'm']);
    assert.throws(() => convert(1, 'm').toBest({ units: ['kg'] }), { code: 'INCOMPATIBLE_UNITS' });
  });
});

describe('format', () => {
  it('formats with up to 2 decimals by default', () => {
    assert.equal(convert(1.23456, 'km').format(), '1.23 km');
    assert.equal(convert(1.23456, 'km').format({ digits: 0 }), '1 km');
    assert.equal(convert(1234.5, 'm').format(), '1,234.5 m');
  });

  it('uses names in the long style', () => {
    assert.equal(convert(1, 'km').format({ style: 'long' }), '1 kilometer');
    assert.equal(convert(2.5, 'ft').format({ style: 'long' }), '2.5 feet');
    assert.equal(convert(1.001, 'km').format({ style: 'long' }), '1 kilometer');
    assert.equal(convert(-1, 'km').format({ style: 'long' }), '-1 kilometer');
  });

  it('formats for a locale', () => {
    assert.equal(convert(1234.5, 'm').format({ locale: 'de-DE' }), '1.234,5 m');
  });

  it('is used by toString', () => {
    assert.equal(String(convert(100, 'C')), '100 °C');
    assert.equal(`${convert(1500, 'm').toBest()}`, '1.5 km');
  });

  it('chooses singular or plural from the printed number', () => {
    assert.equal(convert(1.005, 'm').format({ style: 'long' }), '1.01 meters');
    assert.equal(convert(0.999, 'm').format({ style: 'long' }), '1 meter');
    assert.equal(convert(1, 'm').format({ style: 'long', digits: 0 }), '1 meter');
  });

  it('never prints -0', () => {
    assert.equal(convert(-0.001, 'm').format({ digits: 2 }), '0 m');
    assert.equal(convert(-0.001, 'm').format({ digits: 2, style: 'long' }), '0 meters');
  });

  it('rejects bad options with MetricError', () => {
    assert.throws(() => convert(1, 'm').format({ locale: 'not a locale!' }), { code: 'INVALID_VALUE' });
    assert.throws(() => convert(1, 'm').format({ style: 'LONG' }), { code: 'INVALID_VALUE' });
  });

  it('rejects bad digits', () => {
    assert.throws(() => convert(1, 'm').format({ digits: -1 }), { code: 'INVALID_VALUE' });
    assert.throws(() => convert(1, 'm').format({ digits: 1.5 }), { code: 'INVALID_VALUE' });
  });
});
