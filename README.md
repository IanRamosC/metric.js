<h1 align="center">
  <picture>
    <source srcset="./site/images/logo-dark.svg" media="(prefers-color-scheme: dark)">
    <img alt="Metric.js" src="./site/images/logo.svg" width="160">
  </picture>
  <br>Metric.js
</h1>

<p align="center">Typed, dependency-free unit of measurement conversion for JavaScript.</p>

<p align="center">
  <a href="https://github.com/IanRamosC/metric.js/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/IanRamosC/metric.js/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/metricjs"><img alt="npm" src="https://img.shields.io/npm/v/metricjs"></a>
</p>

```js
import { convert, parse } from 'metricjs'

convert(5, 'km').to('mi')              // 3.10685596118667
convert(1500, 'm').toBest().format()   // "1.5 km"
parse('2.5 cups').to('mL')             // 591.47059125
convert(72, '°F').as('°C').format({ digits: 1 }) // "22.2 °C"
```

- **131 units in 13 dimensions**: length, area, volume, mass, time, temperature, speed, angle, pressure, energy, power, frequency and data
- **Exact definitions** (international yard and pound, IAU light-year, IEC binary prefixes), with float noise rounded away
- **Type-checked units**: `convert(1, 'km').to('kg')` is a compile error in TypeScript
- **No dependencies**, about 6 kB gzipped; ESM, CommonJS and a browser build

## Install

```sh
npm install metricjs
```

Node 22 or later, or any modern browser:

```html
<script src="https://cdn.jsdelivr.net/npm/metricjs/dist/metric.min.js"></script>
<script>
  metric.convert(5, 'km').to('mi')
</script>
```

Upgrading from 1.x? See [MIGRATION.md](https://github.com/IanRamosC/metric.js/blob/master/MIGRATION.md), and [CHANGELOG.md](https://github.com/IanRamosC/metric.js/blob/master/CHANGELOG.md) for every release. Most 1.x code runs unchanged.

## Usage

### Convert

```js
import { convert } from 'metricjs'

convert(5, 'km').to('mi')                 // 3.10685596118667: a number
convert(5, 'km').as('mi')                 // a Quantity: { value: 3.10685596118667, unit: 'mi', dimension: 'length' }
convert('2.5', 'kilometers').to('meters') // 2500
```

A unit can be written as its symbol (`km`, `°C`, `ft²`), an alias (`sqft`, `C`, `kph`) or its name or plural (`kilometer`, `square feet`). Symbols and aliases are case-sensitive, because `MB` (megabyte), `Mb` (megabit) and `mbar` (millibar) are different units. Names, plurals and word aliases (`celsius`, `sqft`) are not case-sensitive, and British spellings (`kilometres`, `litre`) work too.

Quantities are immutable. Each one keeps its own value, so you can store them and convert them later. They don't turn into numbers on their own: use `.value` or `.to()` for maths and comparisons.

### Fluent API

Every unit also has a helper, and every quantity has a `to…()` method for each unit of its dimension:

```js
import metric from 'metricjs'

metric.kilometers(5).toMiles()       // 3.10685596118667
metric.celsius(100).toFahrenheit()   // 212
metric.gibibytes(1).toMebibytes()    // 1024
convert(1, 'mi').toFeet()            // 5280: works on any quantity
```

### Readable units

```js
convert(1500, 'm').toBest()                       // 1.5 km
convert(30, 'in').toBest()                        // 2.5 ft (stays imperial)
convert(1536, 'KiB').toBest()                     // 1.5 MiB
convert(1500, 'm').toBest({ system: 'imperial' }) // 4921.25984251968 ft
convert(3, 'h').toBest({ units: ['min'] })        // 180 min
```

`toBest()` picks the largest unit where the value is at least 1, from the source unit's system: `metric`, `imperial`, `us`, `iec` (KiB, MiB…) or `bit`. Units without a natural scale, like nautical miles, psi or rpm, are returned as they are. `us` uses imperial units where the two share them (length, area, mass).

It picks from everyday units: US volume goes teaspoon, tablespoon, fluid ounce, cup, pint, quart, gallon (`convert(1, 'L').toBest({ system: 'us' })` is `1.06 qt`). Yards, stones, astronomical units and light-years are left out; to use them, list the units yourself: `toBest({ units: ['km', 'au', 'ly'] })`.

### Format

```js
convert(1.23456, 'km').format()                  // "1.23 km"
convert(2.5, 'ft').format({ style: 'long' })     // "2.5 feet"
convert(1234.5, 'm').format({ locale: 'de-DE' }) // "1.234,5 m"
String(convert(100, 'C'))                        // "100 °C"
```

Options: `digits` (maximum fraction digits, default 2), `style` (`'short'` or `'long'`) and `locale` (default `en-US`, so output is the same on every machine). Without `digits`, a value that would round to 0 shows 2 significant digits instead: `convert(0.004, 'm').format()` is `"0.004 m"`, and below 0.000001 it switches to scientific notation (`"1e-20 m"`). Pass `digits` to always round: `format({ digits: 2 })` is `"0 m"`.

A quantity turns into this text in templates and concatenation (`` `${q}` ``), but not into a number: `a > b` would compare text, and `"10 km" < "9 km"`. So numeric use throws `INVALID_VALUE`. Compare values in one unit instead:

```js
const a = convert(10, 'km'), b = convert(9000, 'm')
a > b                    // throws MetricError
a.to('km') > b.to('km')  // true
```

`sort()` can't be caught the same way, because it compares text without asking for a number: `[10 m, 9 m, 100 m].sort()` gives `10 m, 100 m, 9 m`. Pass a comparison: `.sort((a, b) => a.to('m') - b.to('m'))`.

### Parse

```js
import { parse } from 'metricjs'

parse('5 km').to('mi')         // 3.10685596118667
parse('-3.5e2 °C').value       // -350
parse('2.5 Kilometers').unit   // "km"
parse('1 1/2 cups').value      // 1.5
parse('10 sq ft').unit         // "ft²"
```

Fractions (`1/2`, `1 1/2`, `1½`), typed-out symbols (`m^2`, `° C`, `km / h`) and common abbreviations (`fl oz`, `sq ft`, `hrs`, `mins`, `72 degrees F`) work in `parse()`, `convert()` and `isUnit()`. Mixed units such as `5 ft 11 in` are not supported yet. A bare `degrees` is an angle: `parse('100 degrees')` is 100°, so write `100 degrees F` or `100 °C` for temperatures. Commas are rejected rather than guessed, since `1,000` could mean a thousand or one.

### Look up units

```js
import { units, dimensions, describe, isUnit } from 'metricjs'

dimensions()       // ['length', 'area', 'volume', ...]
units('power')     // [{ symbol: 'W', name: 'watt', ... }, ...]
describe('sqft')   // { symbol: 'ft²', name: 'square foot', plural: 'square feet', dimension: 'area', ... }
isUnit(userInput)  // type guard for strings from users or config
```

### Errors

Every error is a `MetricError` with a `code`:

| Code | When |
|---|---|
| `INVALID_VALUE` | The value isn't a finite number or a plain decimal string (`true`, `''`, `'0x10'`, `NaN`) |
| `UNKNOWN_UNIT` | The unit doesn't exist. The message suggests a close match: `Did you mean "km"?` |
| `UNKNOWN_DIMENSION` | `units()` was given an unknown dimension |
| `INCOMPATIBLE_UNITS` | The units measure different things, e.g. `km` and `kg` |
| `OUT_OF_RANGE` | The result is too large to represent |
| `PARSE_ERROR` | `parse()` couldn't find a number followed by a unit |

### Precision

Results are rounded to 15 significant digits, the most a JavaScript number can represent reliably. That removes floating-point noise: `1.1 m` is `110 cm`, not `110.00000000000001`. Temperature conversions also round to 10 decimal places, so `0 °C` is exactly `32 °F`. Converting to the same unit returns the value unchanged.

Temperatures below absolute zero are converted like any other value, as in 1.x, rather than rejected.

A year (`yr`) is 365 days. There is no month unit, because months vary in length.

### TypeScript

Types ship with the package. Units are checked per dimension:

```ts
convert(1, 'km').to('mi')        // ok
convert(1, 'km').to('kg')        // error: 'kg' is not a length unit
metric.kilometers(1).toGrams()   // error
const unit: string = getUnitFromUser()
if (isUnit(unit)) convert(1, unit) // narrowed
```

A unit from the wrong dimension, or an unknown one, fails with a message in the parameter type: `Argument of type '"kg"' is not assignable to parameter of type '"kg is not a unit of length"'`, or `'"kmm is not a known unit"'` in `convert()`. A `UnitKey<'length'>` in your own function's signature still lists every accepted spelling when it fails, since TypeScript prints the type as declared.

The types accept every symbol, alias, name and plural in the tables, plus British spellings (`kilometres`). The runtime is more lenient: names also match in any case (`Kilometers`), so for strings from users, check them with `isUnit()`. A quantity whose dimension isn't known at compile time, like the result of `parse()`, accepts any unit in `.to()` and checks it at runtime.

Tested with TypeScript 5.0 to 7.0, for ESM, CommonJS and bundler module settings. One limitation: inside a function that is generic over the unit (`<U extends UnitKey<'length'>>`), `.to()` can't be typed. Use a parameter of type `UnitKey<'length'>` instead.

## Units

<!-- units:start -->

131 units in 13 dimensions. Generated from the unit tables by `npm run docs`.

<details><summary><b>Length</b> (16)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `nm` | nanometer |  | `nanometers()` |
| `µm` | micrometer | `um` `μm` | `micrometers()` |
| `mm` | millimeter |  | `millimeters()` |
| `cm` | centimeter |  | `centimeters()` |
| `dm` | decimeter |  | `decimeters()` |
| `m` | meter | `metre` | `meters()` |
| `dam` | decameter |  | `decameters()` |
| `hm` | hectometer |  | `hectometers()` |
| `km` | kilometer |  | `kilometers()` |
| `in` | inch |  | `inches()` |
| `ft` | foot |  | `feet()` |
| `yd` | yard |  | `yards()` |
| `mi` | mile |  | `miles()` |
| `nmi` | nautical mile |  | `nauticalMiles()` |
| `au` | astronomical unit |  | `astronomicalUnits()` |
| `ly` | light-year |  | `lightYears()` |

</details>

<details><summary><b>Area</b> (10)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `mm²` | square millimeter | `mm2` | `squareMillimeters()` |
| `cm²` | square centimeter | `cm2` | `squareCentimeters()` |
| `m²` | square meter | `m2` `sqm` `sq m` | `squareMeters()` |
| `ha` | hectare |  | `hectares()` |
| `km²` | square kilometer | `km2` `sqkm` `sq km` | `squareKilometers()` |
| `in²` | square inch | `in2` `sqin` `sq in` | `squareInches()` |
| `ft²` | square foot | `ft2` `sqft` `sq ft` | `squareFeet()` |
| `yd²` | square yard | `yd2` `sqyd` `sq yd` | `squareYards()` |
| `ac` | acre |  | `acres()` |
| `mi²` | square mile | `mi2` `sqmi` `sq mi` | `squareMiles()` |

</details>

<details><summary><b>Volume</b> (17)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `mL` | milliliter | `ml` `cm³` `cm3` `cc` | `milliliters()` |
| `cL` | centiliter | `cl` | `centiliters()` |
| `dL` | deciliter | `dl` | `deciliters()` |
| `L` | liter | `l` `litre` | `liters()` |
| `m³` | cubic meter | `m3` | `cubicMeters()` |
| `tsp` | teaspoon |  | `teaspoons()` |
| `tbsp` | tablespoon |  | `tablespoons()` |
| `fl-oz` | fluid ounce | `floz` `fl oz` | `fluidOunces()` |
| `cup` | cup |  | `cups()` |
| `pt` | pint |  | `pints()` |
| `qt` | quart |  | `quarts()` |
| `gal` | gallon |  | `gallons()` |
| `imp-fl-oz` | imperial fluid ounce |  | `imperialFluidOunces()` |
| `imp-pt` | imperial pint |  | `imperialPints()` |
| `imp-gal` | imperial gallon |  | `imperialGallons()` |
| `in³` | cubic inch | `in3` | `cubicInches()` |
| `ft³` | cubic foot | `ft3` | `cubicFeet()` |

</details>

<details><summary><b>Mass</b> (15)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `ng` | nanogram |  | `nanograms()` |
| `µg` | microgram | `ug` `μg` `mcg` | `micrograms()` |
| `mg` | milligram |  | `milligrams()` |
| `cg` | centigram |  | `centigrams()` |
| `dg` | decigram |  | `decigrams()` |
| `g` | gram |  | `grams()` |
| `dag` | decagram |  | `decagrams()` |
| `hg` | hectogram |  | `hectograms()` |
| `kg` | kilogram |  | `kilograms()` |
| `t` | tonne | `metric ton` | `tonnes()` |
| `oz` | ounce |  | `ounces()` |
| `lb` | pound | `lbs` | `pounds()` |
| `st` | stone |  | `stones()` |
| `long-ton` | long ton |  | `longTons()` |
| `short-ton` | short ton |  | `shortTons()` |

</details>

<details><summary><b>Time</b> (11)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `ns` | nanosecond |  | `nanoseconds()` |
| `µs` | microsecond | `us` `μs` | `microseconds()` |
| `ms` | millisecond |  | `milliseconds()` |
| `cs` | centisecond |  | `centiseconds()` |
| `ds` | decisecond |  | `deciseconds()` |
| `s` | second | `sec` `secs` | `seconds()` |
| `min` | minute | `mins` | `minutes()` |
| `h` | hour | `hr` `hrs` | `hours()` |
| `d` | day |  | `days()` |
| `wk` | week | `w` `wks` | `weeks()` |
| `yr` | year (365 days) | `y` `yrs` | `years()` |

</details>

<details><summary><b>Temperature</b> (4)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `K` | kelvin |  | `kelvin()` |
| `°C` | degree Celsius | `C` `degC` `℃` `celsius` `Celsius` `degrees C` `degree C` `deg C` | `celsius()` |
| `°F` | degree Fahrenheit | `F` `degF` `℉` `fahrenheit` `Fahrenheit` `degrees F` `degree F` `deg F` | `fahrenheit()` |
| `°R` | degree Rankine | `R` `degR` `rankine` `Rankine` | `rankine()` |

</details>

<details><summary><b>Speed</b> (5)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `m/s` | meter per second | `mps` | `metersPerSecond()` |
| `km/h` | kilometer per hour | `kph` `kmh` | `kilometersPerHour()` |
| `mph` | mile per hour |  | `milesPerHour()` |
| `ft/s` | foot per second | `fps` | `feetPerSecond()` |
| `kn` | knot | `kt` | `knots()` |

</details>

<details><summary><b>Angle</b> (6)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `rad` | radian |  | `radians()` |
| `deg` | degree | `°` | `degrees()` |
| `grad` | gradian | `gon` | `gradians()` |
| `turn` | turn | `rev` | `turns()` |
| `arcmin` | arcminute | `′` | `arcminutes()` |
| `arcsec` | arcsecond | `″` | `arcseconds()` |

</details>

<details><summary><b>Pressure</b> (11)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `Pa` | pascal |  | `pascals()` |
| `hPa` | hectopascal |  | `hectopascals()` |
| `kPa` | kilopascal |  | `kilopascals()` |
| `MPa` | megapascal |  | `megapascals()` |
| `bar` | bar |  | `bars()` |
| `mbar` | millibar |  | `millibars()` |
| `atm` | atmosphere |  | `atmospheres()` |
| `psi` | pound per square inch |  | `poundsPerSquareInch()` |
| `mmHg` | millimeter of mercury |  | `millimetersOfMercury()` |
| `inHg` | inch of mercury |  | `inchesOfMercury()` |
| `Torr` | torr | `torr` | `torr()` |

</details>

<details><summary><b>Energy</b> (11)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `J` | joule |  | `joules()` |
| `kJ` | kilojoule |  | `kilojoules()` |
| `MJ` | megajoule |  | `megajoules()` |
| `GJ` | gigajoule |  | `gigajoules()` |
| `Wh` | watt-hour |  | `wattHours()` |
| `kWh` | kilowatt-hour |  | `kilowattHours()` |
| `cal` | calorie |  | `calories()` |
| `kcal` | kilocalorie | `Cal` | `kilocalories()` |
| `eV` | electronvolt |  | `electronvolts()` |
| `BTU` | British thermal unit | `Btu` | `britishThermalUnits()` |
| `ft-lb` | foot-pound | `ft-lbf` `ft·lbf` | `footPounds()` |

</details>

<details><summary><b>Power</b> (6)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `W` | watt |  | `watts()` |
| `kW` | kilowatt |  | `kilowatts()` |
| `MW` | megawatt |  | `megawatts()` |
| `GW` | gigawatt |  | `gigawatts()` |
| `hp` | horsepower |  | `horsepower()` |
| `PS` | metric horsepower |  | `metricHorsepower()` |

</details>

<details><summary><b>Frequency</b> (5)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `Hz` | hertz |  | `hertz()` |
| `kHz` | kilohertz |  | `kilohertz()` |
| `MHz` | megahertz |  | `megahertz()` |
| `GHz` | gigahertz |  | `gigahertz()` |
| `rpm` | revolution per minute |  | `revolutionsPerMinute()` |

</details>

<details><summary><b>Data</b> (14)</summary>

| Symbol | Name | Also accepts | Fluent |
|---|---|---|---|
| `b` | bit |  | `bits()` |
| `kb` | kilobit |  | `kilobits()` |
| `Mb` | megabit |  | `megabits()` |
| `Gb` | gigabit |  | `gigabits()` |
| `B` | byte |  | `bytes()` |
| `kB` | kilobyte |  | `kilobytes()` |
| `MB` | megabyte |  | `megabytes()` |
| `GB` | gigabyte |  | `gigabytes()` |
| `TB` | terabyte |  | `terabytes()` |
| `PB` | petabyte |  | `petabytes()` |
| `KiB` | kibibyte |  | `kibibytes()` |
| `MiB` | mebibyte |  | `mebibytes()` |
| `GiB` | gibibyte |  | `gibibytes()` |
| `TiB` | tebibyte |  | `tebibytes()` |

</details>

<!-- units:end -->

## Roadmap

Not in 2.0, but possible later: mixed amounts (`5 ft 11 in`), arithmetic between quantities, compound units (km/h from km ÷ h), user-defined units, currency and localized unit names. Open an issue if you need one.

## Development

```sh
npm install
npm run build        # dist/
npm test             # runtime tests against dist/
npm run test:types   # type-level tests
npm run lint
npm run docs         # regenerate the unit reference in this README and site/
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) to add a unit.

## License

[MIT](./LICENSE) © Ian Ramos
