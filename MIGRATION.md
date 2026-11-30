# Migrating from 1.x to 2.0

Most 1.x code runs unchanged on 2.0. `metric.kilometers(5).toMiles()` and
every other 1.x helper and method still exist, through `require()`,
`import`, AMD `define()` and the `<script>` global, including in Jest.

## Requirements

- **Node 22 or later** (1.x had no stated minimum). Browsers need ES2020.
- The browser build is UMD, as before: `window.metric`, AMD or `require()`.
  It lives at `dist/metric.min.js`, with a copy at the old path
  `metric.min.js`, so pinned CDN URLs and `require('metricjs/metric.min.js')`
  keep working. Other deep imports are blocked by the package's `exports`.

## Breaking changes

| 1.x | 2.0 |
|---|---|
| `metric.meters(true)` was 1 meter, `metric.meters('')` was 0 | Both throw `MetricError` with code `INVALID_VALUE`. Only finite numbers and plain decimal strings are accepted. |
| Errors were plain `Error`s with free-form messages | Errors are `MetricError` with a `code` (see the README). Check `error.code`, not the message. |
| `metric.value` and `metric.setValue()` exposed internal state | Removed. Keep the quantity instead: `const length = metric.meters(5)`. |
| `new Number(3)` and `[5]` were accepted as values | Rejected with `INVALID_VALUE`; pass a number or numeric string. |
| Quantities had no number or string value: `a > b` was always `false`, `+q` was `NaN`, `String(q)` was `[object Object]` | `String(q)` and templates give `"5 m"`. Numeric use (`a > b`, `q * 2`) throws `INVALID_VALUE`; compare `a.to('m') > b.to('m')`. |
| `Object.keys(metric.meters(1))` listed the to-methods | A quantity's own keys are `value`, `unit` and `dimension`; to-methods are on its prototype. They still work when detached (`const { toFeet } = q`). |
| Results were raw floats (`1.1 m` → `110.00000000000001 cm`) | Rounded to 15 significant digits (`110`); temperatures also to 10 decimal places. |
| Some constants were approximate | Exact definitions, a change already made in 1.0.2. |

## Deprecated names

These misspelled 1.x names keep working, print one warning each, and will
be removed in 3.0:

| Deprecated | Use |
|---|---|
| `lightyears()` | `lightYears()` |
| `feets()` | `feet()` |
| `squareFoots()` | `squareFeet()` |
| `footsPerSecond()` | `feetPerSecond()` |
| `longtons()` | `longTons()` |
| `knot()` | `knots()` |
| `.toLightyears()` | `.toLightYears()` |
| `.toMillimimeters()` | `.toMillimeters()` |
| `.toMillimigrams()` | `.toMilligrams()` |
| `.toFeets()` | `.toFeet()` |
| `.toSquareFoots()` | `.toSquareFeet()` |
| `.toFootsPerSecond()` | `.toFeetPerSecond()` |
| `.toMetersPerSeconds()` | `.toMetersPerSecond()` |
| `.toKnot()` | `.toKnots()` |
| `.toLongtons()` | `.toLongTons()` |

In TypeScript they are marked `@deprecated`, so editors strike them through.

## New in 2.0

The string API (`convert(5, 'km').to('mi')`), `parse()`, `format()`,
`toBest()`, `units()`, `describe()` and `isUnit()`, TypeScript types, and
six new dimensions: volume, pressure, energy, power, frequency and data.
The 1.x category called "distance" is called `length` in `units()` and
`describe()`.
