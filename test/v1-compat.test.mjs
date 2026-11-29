// The 1.x test suite, run against 2.x through CommonJS and ESM.
// Only the error assertions changed: 2.x throws MetricError with a code.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import esm from '../dist/index.mjs';

const require = createRequire(import.meta.url);

const close = (actual, expected, digits = 9) => {
  const tolerance = Math.abs(expected) * Math.pow(10, -digits) || Math.pow(10, -digits);
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be close to ${expected}`
  );
};

for (const [label, metric] of [['require', require('../dist/index.cjs')], ['import', esm]]) {
  describe(`1.x API via ${label}`, () => {
    it('exposes the package version', () => {
      assert.equal(metric.version, require('../package.json').version);
    });

    it('converts distance', () => {
      close(metric.kilometers(1).toMeters(), 1000);
      close(metric.miles(1).toKilometers(), 1.609344);
      close(metric.feets(3).toYards(), 1);
      close(metric.inches(12).toFeets(), 1);
      close(metric.nauticalMiles(1).toMeters(), 1852);
    });

    it('converts area', () => {
      close(metric.hectares(1).toSquareMeters(), 10000);
      close(metric.squareKilometers(1).toHectares(), 100);
      close(metric.squareFoots(1).toSquareInches(), 144);
      close(metric.squareYards(1).toSquareFoots(), 9);
      close(metric.squareMiles(1).toAcres(), 640);
      close(metric.acres(1).toSquareFoots(), 43560);
    });

    it('uses exact unit definitions', () => {
      close(metric.lightyears(1).toMeters(), 9460730472580800);
      close(metric.longtons(1).toPounds(), 2240);
      close(metric.pounds(1).toOunces(), 16);
      close(metric.milesPerHour(60).toKilometersPerHour(), 96.56064);
    });

    it('converts time', () => {
      close(metric.hours(1).toMinutes(), 60);
      close(metric.days(7).toWeeks(), 1);
      close(metric.milliseconds(1500).toSeconds(), 1.5);
    });

    it('converts temperature', () => {
      close(metric.celsius(100).toFahrenheit(), 212);
      close(metric.celsius(0).toKelvin(), 273.15);
      close(metric.fahrenheit(32).toCelsius(), 0);
      close(metric.fahrenheit(212).toKelvin(), 373.15);
      close(metric.kelvin(0).toCelsius(), -273.15);
      close(metric.kelvin(373.15).toFahrenheit(), 212);
      close(metric.celsius(25).toCelsius(), 25);
    });

    it('converts mass', () => {
      close(metric.kilograms(1).toGrams(), 1000);
      close(metric.pounds(1).toGrams(), 453.59237);
      close(metric.pounds(1).toOunces(), 16, 6);
      close(metric.stones(1).toPounds(), 14, 6);
    });

    it('converts speed', () => {
      close(metric.metersPerSecond(1).toKilometersPerHour(), 3.6);
      close(metric.knot(1).toKilometersPerHour(), 1.852);
    });

    it('converts angles', () => {
      close(metric.degrees(180).toRadians(), Math.PI);
      close(metric.radians(Math.PI).toDegrees(), 180);
    });

    it('accepts zero and numeric strings', () => {
      assert.equal(metric.meters(0).toCentimeters(), 0);
      close(metric.meters('2').toCentimeters(), 200);
    });

    it('keeps each value independent of later calls', () => {
      const length = metric.meters(5);
      const temperature = metric.celsius(100);
      metric.kilometers(1);
      metric.fahrenheit(0);
      close(length.toCentimeters(), 500);
      close(temperature.toKelvin(), 373.15);
    });

    it('works when a helper is destructured', () => {
      const { meters } = metric;
      close(meters(2).toCentimeters(), 200);
    });

    it('works when a to-method is detached', () => {
      const { toCentimeters } = metric.meters(2);
      close(toCentimeters(), 200);
      close([metric.feets(3).toYards].map((f) => f())[0], 1);
    });

    it('no longer exposes the last value set (removed in 2.0)', () => {
      metric.grams(3);
      assert.equal(metric.value, undefined);
    });

    it('throws on invalid input', () => {
      assert.throws(() => metric.meters(null), { code: 'INVALID_VALUE' });
      assert.throws(() => metric.meters(undefined), { code: 'INVALID_VALUE' });
      assert.throws(() => metric.meters('abc'), { code: 'INVALID_VALUE' });
    });
  });
}
