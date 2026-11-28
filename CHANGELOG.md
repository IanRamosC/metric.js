# Changelog

## 1.0.2

- Fix: every call shared one global value, so a stored result changed after later calls
  (`const a = metric.meters(5); metric.kilometers(1); a.toCentimeters()` returned 100000).
- Fix: helpers work when destructured (`const { meters } = metric`).
- Fix: use exact unit definitions for light-year, square mile, square yard, square foot,
  acre, long ton, ounce and mile per hour. Results for these units change slightly.
- Only `metric.js` and `metric.min.js` are published to npm.

## 1.0.1

- Initial public release.
