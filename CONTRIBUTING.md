# Contributing

1.  Fork the project and clone your fork, then create a branch:

        git checkout -b <branch>

2.  To add a unit, add one line to its table in `src/units/<dimension>.ts`:

    - `symbol`: the canonical, case-sensitive symbol (`km`, `°C`, `ft²`)
    - `name`: lowercase except proper names (`degree Celsius`)
    - `plural`: only when it isn't the name plus "s" (`feet`)
    - `helper`: the fluent helper name, only when it isn't the plural in camelCase
      (`squareFeet` is derived from `square feet`; `celsius` has to be given)
    - `factor`: how many base units one unit is worth, from an exact
      definition where one exists (cite it in your pull request)
    - `system`: `metric`, `imperial`, `us`, `iec`, `bit` or `other`
    - `best: true` if `toBest()` should pick it
    - `aliases`: other spellings people type (`sqft`, `kph`)

    Symbols, aliases, names and helpers must be unique across all
    dimensions; the tests check this.

3.  Add a test with a known exact value to `test/convert.test.mjs`.

4.  Run the checks and regenerate the docs:

        npm run build && npm test && npm run test:types && npm run lint
        npm run docs

5.  Push to your fork and open a pull request.
