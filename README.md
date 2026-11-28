Metric.js
=====

Lightweight easy-to-use library for unit of measurement conversion.

<p align="center">
  <img alt="Metric.js" src="./metric.svg" width="300px" />
</p>

[![CI](https://github.com/IanRamosC/metric.js/actions/workflows/ci.yml/badge.svg)](https://github.com/IanRamosC/metric.js/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/metricjs)](https://www.npmjs.com/package/metricjs)

### What is ~~love~~ Metric?

Metric.js is a lightweight, dependency-free library that provides an easy way to convert units of measurement: distance, area, time, temperature, mass, speed and angle.

### Installation

```sh
npm install metricjs
```

or load it in the browser, where it is available as `window.metric`:

```html
<script src="https://cdn.jsdelivr.net/npm/metricjs/metric.min.js"></script>
```

### Usage

The first call says which unit you are converting from, the second (starting with `to`) which unit you want:

```js
const metric = require("metricjs")

metric.kilometers(42.195).toMiles()  // 26.218...
metric.celsius(100).toFahrenheit()   // 212
metric.pounds(1).toGrams()           // 453.59237

const birthday = new Date("1995-03-01T00:00:00Z").getTime()
const age = metric.milliseconds(Date.now() - birthday).toYears()
```

[You can find the full list of units in the documentation](https://ianramosc.github.io/metric.js)

### Development

```sh
npm install
npm run build   # lint and minify into metric.min.js
npm test
```

### License

[MIT](./LICENSE) © Ian Ramos
