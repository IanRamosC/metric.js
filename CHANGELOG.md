# Changelog

## 2.0.0-beta.0

A rewrite in TypeScript with a new string API. 1.x code keeps working;
see [MIGRATION.md](./MIGRATION.md).

- New: `convert(5, 'km').to('mi')`, `.as()`, `.toBest()`, `.format()`, `parse()`,
  `units()`, `dimensions()`, `describe()` and `isUnit()`.
- New: volume, pressure, energy, power, frequency and data, plus more length and
  angle units: 131 units in 13 dimensions.
- New: TypeScript types that check units per dimension.
- New: `MetricError` with a `code`, and "did you mean" hints for unknown units.
- Changed: results are rounded to 15 significant digits.
- Changed: invalid values such as `true` and `''` now throw.
- Changed: requires Node 22 or later; the UMD browser build is `dist/metric.min.js`
  (also kept at `metric.min.js`).
- Removed: `metric.value` and `metric.setValue()`.
- Deprecated: misspelled 1.x names such as `feets()` and `toMillimimeters()`.

## 1.0.2

- Fix: every call shared one global value, so a stored result changed after later calls
  (`const a = metric.meters(5); metric.kilometers(1); a.toCentimeters()` returned 100000).
- Fix: helpers work when destructured (`const { meters } = metric`).
- Fix: use exact unit definitions for light-year, square mile, square yard, square foot,
  acre, long ton, ounce and mile per hour. Results for these units change slightly.
- Only `metric.js` and `metric.min.js` are published to npm.

## 1.0.1

- Initial public release.
