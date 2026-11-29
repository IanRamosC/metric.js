import { describe as suite, it } from 'node:test';
import assert from 'node:assert/strict';
import { describe, dimensions, isUnit, units, MetricError } from '../dist/index.mjs';

suite('dimensions and units', () => {
  it('lists the 13 dimensions in order', () => {
    assert.deepEqual(dimensions(), [
      'length', 'area', 'volume', 'mass', 'time', 'temperature', 'speed',
      'angle', 'pressure', 'energy', 'power', 'frequency', 'data',
    ]);
  });

  it('has the expected number of units', () => {
    assert.equal(units('length').length, 16);
    assert.equal(units().length, 131);
  });

  it('returns fresh frozen copies', () => {
    const list = units('mass');
    assert.ok(Object.isFrozen(list[0]));
    list.pop();
    assert.equal(units('mass').length, 15);
  });

  it('rejects unknown dimensions', () => {
    assert.throws(() => units('distance'), (error) => {
      assert.ok(error instanceof MetricError);
      assert.equal(error.name, 'MetricError');
      assert.equal(error.code, 'UNKNOWN_DIMENSION');
      return true;
    });
  });
});

suite('uniqueness across all dimensions', () => {
  const all = units();
  const owner = (map, key, unit, kind) => {
    const previous = map.get(key);
    assert.ok(previous === undefined || previous === unit.symbol, `${kind} "${key}" is used by ${previous} and ${unit.symbol}`);
    map.set(key, unit.symbol);
  };

  it('symbols and aliases are unique (case-sensitive)', () => {
    const exact = new Map();
    for (const unit of all) for (const key of [unit.symbol, ...unit.aliases]) owner(exact, key, unit, 'key');
  });

  it('names and plurals are unique (case-insensitive) and never shadow another unit', () => {
    const exact = new Map();
    for (const unit of all) for (const key of [unit.symbol, ...unit.aliases]) exact.set(key, unit.symbol);
    const folded = new Map();
    for (const unit of all) {
      const words = unit.aliases.filter((alias) => /^[a-z][a-z ]{3,}$/i.test(alias));
      for (const key of [unit.name, unit.plural, ...words]) {
        owner(folded, key.toLowerCase(), unit, 'name');
        const shadowed = exact.get(key);
        assert.ok(shadowed === undefined || shadowed === unit.symbol, `name "${key}" equals the symbol of ${shadowed}`);
      }
    }
  });

});

suite('describe and isUnit', () => {
  it('describes a unit', () => {
    assert.deepEqual({ ...describe('km') }, {
      symbol: 'km', name: 'kilometer', plural: 'kilometers', dimension: 'length', system: 'metric', aliases: [],
    });
    assert.equal(describe('yr').note, '365 days');
  });

  it('matches names and plurals case-insensitively, symbols exactly', () => {
    assert.equal(describe('Kilometers').symbol, 'km');
    assert.equal(describe('degrees celsius').symbol, '°C');
    assert.equal(describe('KM'), undefined);
  });

  it('accepts both micro characters', () => {
    assert.equal(describe('µm').symbol, 'µm');
    assert.equal(describe('μm').symbol, 'µm');
    assert.equal(describe('um').symbol, 'µm');
  });

  it('keeps bits, bytes and millibar apart', () => {
    assert.equal(describe('MB').name, 'megabyte');
    assert.equal(describe('Mb').name, 'megabit');
    assert.equal(describe('mbar').name, 'millibar');
    assert.equal(describe('mb'), undefined);
  });

  it('isUnit', () => {
    assert.equal(isUnit('ft²'), true);
    assert.equal(isUnit('ft2'), true);
    assert.equal(isUnit('kms'), false);
    assert.equal(isUnit(5), false);
  });

  it('describe returns undefined for non-strings', () => {
    assert.equal(describe(undefined), undefined);
  });
});
