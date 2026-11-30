# Changelog

## 2.0.0

The same code as 2.0.0-rc.0. Everything new since 1.x is in the entries below, from
2.0.0-beta.0 up; to upgrade, see [MIGRATION.md](./MIGRATION.md).

## 2.0.0-rc.0

Release candidate: 2.0.0 will be this code with only the version changed.

- Changed: scientific notation uses a lowercase `e` (`1.5e-7 m`), as JavaScript does.
- Docs: a bare `degrees` parses as an angle; the README now says most (not all) 1.x code
  runs unchanged, matching MIGRATION.md.

## 2.0.0-beta.2

From testing beta.1:

- New: `parse()` reads `½`-style fractions (`1½ cups`) and `72 degrees F`, `deg C`.
- New: `convert()` and `toBest({ units })` also name a wrong unit in TypeScript errors
  (`"kmm is not a known unit"`, `"kg is not a unit of length"`).
- Changed: `format()` shows values below 0.000001 in scientific notation (`1E-20 m`).
- Changed: the browser build is back to 6.1 kB gzipped; plurals and helper names that
  follow the usual pattern are derived instead of stored.
- Docs: sorting quantities, and links to MIGRATION.md and CHANGELOG.md that work
  outside GitHub.

## 2.0.0-beta.1

From testing beta.0:

- Fix: comparing quantities (`a > b`) compared their text, so `10 km > 9 km` was false.
  Numeric use of a quantity now throws `INVALID_VALUE`; string use is unchanged.
- Fix: `format()` is about 20 times faster; it reuses `Intl.NumberFormat` objects.
- Fix: `format()` without `digits` shows small values to 2 significant digits
  (`0.004 m`) instead of `0 m`.
- New: `toBest()` uses pints and quarts, so 1 L in US units is `1.06 qt`, and `3 pt` is
  `1.5 qt` rather than `6 cup`.
- New: `parse()` reads fractions (`1 1/2 cups`). `fl oz`, `sq ft` (and other `sq`
  units), `hrs`, `mins`, `secs`, `wks`, `yrs`, `m^2`, `° C` and `km / h` are accepted
  everywhere.
- New: "did you mean" lists units that differ only in case (`mb`: `MB` or `Mb`) and
  prefers units with the same start (`kmm`: `km`).
- New: a unit from the wrong dimension is a readable TypeScript error
  (`"kg is not a unit of length"`).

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
