// Generates the unit reference from the built library, so docs cannot drift from the tables.
//   node scripts/build-docs.mjs          update README.md and write site/index.html
//   node scripts/build-docs.mjs --check  exit 1 if README.md is out of date
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import metric, { dimensions, units, version } from '../dist/index.mjs';

const root = new URL('../', import.meta.url);
const START = '<!-- units:start -->';
const END = '<!-- units:end -->';

// helper name for each canonical symbol
const helperOf = new Map();
for (const key of Object.keys(metric)) {
  if (typeof metric[key] !== 'function' || !/^[a-z]/.test(key)) continue;
  try {
    helperOf.set(metric[key](1).unit, key);
  } catch {
    // not a helper (convert, parse, ...)
  }
}

const title = (dimension) => dimension.charAt(0).toUpperCase() + dimension.slice(1);
const rows = (dimension) =>
  units(dimension).map((unit) => ({
    symbol: unit.symbol,
    name: unit.note ? `${unit.name} (${unit.note})` : unit.name,
    aliases: unit.aliases,
    helper: helperOf.get(unit.symbol),
  }));

// --- README section ---
const code = (text) => '`' + text.replaceAll('|', '\\|') + '`';
const markdown = [
  START,
  '',
  `${units().length} units in ${dimensions().length} dimensions. Generated from the unit tables by \`npm run docs\`.`,
  '',
];
for (const dimension of dimensions()) {
  markdown.push(`<details><summary><b>${title(dimension)}</b> (${units(dimension).length})</summary>`, '');
  markdown.push('| Symbol | Name | Also accepts | Fluent |', '|---|---|---|---|');
  for (const row of rows(dimension)) {
    markdown.push(`| ${code(row.symbol)} | ${row.name} | ${row.aliases.map(code).join(' ')} | ${code(`${row.helper}()`)} |`);
  }
  markdown.push('', '</details>', '');
}
markdown.push(END);
const section = markdown.join('\n');

const readmeUrl = new URL('README.md', root);
const readme = readFileSync(readmeUrl, 'utf8');
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end === -1) throw new Error(`README.md needs ${START} and ${END} markers`);
const updated = readme.slice(0, start) + section + readme.slice(end + END.length);

if (process.argv.includes('--check')) {
  if (updated !== readme) {
    console.error('README.md unit reference is out of date: run `npm run docs`.');
    process.exit(1);
  }
  console.log('README.md unit reference is up to date.');
  process.exit(0);
}
writeFileSync(readmeUrl, updated);

// --- docs site ---
const escape = (text) =>
  String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const tables = dimensions()
  .map((dimension) => {
    const body = rows(dimension)
      .map(
        (row) =>
          `<tr><td><code>${escape(row.symbol)}</code></td><td>${escape(row.name)}</td>` +
          `<td>${row.aliases.map((alias) => `<code>${escape(alias)}</code>`).join(' ')}</td>` +
          `<td><code>metric.${escape(row.helper)}()</code></td></tr>`,
      )
      .join('\n');
    return `<section id="${dimension}"><h3>${title(dimension)}</h3>
<table><thead><tr><th>Symbol</th><th>Name</th><th>Also accepts</th><th>Fluent</th></tr></thead>
<tbody>
${body}
</tbody></table></section>`;
  })
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Metric.js: unit conversion for JavaScript</title>
<meta name="description" content="Typed, dependency-free unit of measurement conversion for JavaScript.">
<link rel="icon" href="images/logo.svg">
<style>
  :root { color-scheme: light dark; --fg: #2c3e50; --bg: #eee; --card: #fff; --line: #ccc; --code: #e9e9e9; --accent: #ce0505; }
  @media (prefers-color-scheme: dark) { :root { --fg: #ecf0f1; --bg: #15191d; --card: #1f252b; --line: #3a434c; --code: #2a3138; --accent: #ff6b6b; } }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.5 system-ui, Helvetica, sans-serif; background: var(--bg); color: var(--fg); }
  header { text-align: center; padding: 32px 16px 8px; }
  header img { width: 120px; height: 120px; }
  header p { margin: 4px 0 0; opacity: .8; }
  main { max-width: 960px; margin: 16px auto 48px; padding: 24px; background: var(--card); border-radius: 8px; }
  h2 { margin-top: 32px; padding-bottom: 4px; border-bottom: 1px solid var(--line); }
  h2:first-child { margin-top: 0; }
  pre, code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 14px; }
  pre { background: var(--code); padding: 12px; border-radius: 6px; overflow-x: auto; }
  td code { background: var(--code); padding: 1px 4px; border-radius: 3px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--line); vertical-align: top; }
  nav a { margin-right: 12px; color: var(--accent); }
  a { color: var(--accent); }
</style>
</head>
<body>
<header>
  <picture>
    <source srcset="images/logo-dark.svg" media="(prefers-color-scheme: dark)">
    <img src="images/logo.svg" alt="Metric.js logo">
  </picture>
  <h1>Metric.js</h1>
  <p>Typed, dependency-free unit conversion for JavaScript · v${escape(version)}</p>
</header>
<main>
<h2>Install</h2>
<pre>npm install metricjs</pre>
<pre>&lt;script src="https://cdn.jsdelivr.net/npm/metricjs/dist/metric.min.js"&gt;&lt;/script&gt;</pre>
<h2>Usage</h2>
<pre>import metric, { convert, parse } from 'metricjs'

convert(5, 'km').to('mi')            // 3.10685596118667
convert(1500, 'm').toBest().format() // "1.5 km"
parse('2.5 cups').to('mL')           // 591.47059125
metric.celsius(100).toFahrenheit()   // 212</pre>
<p>Full API: <a href="https://github.com/IanRamosC/metric.js#readme">README on GitHub</a>.</p>
<h2>Units</h2>
<nav>${dimensions().map((d) => `<a href="#${d}">${title(d)}</a>`).join('')}</nav>
${tables}
</main>
</body>
</html>
`;
mkdirSync(new URL('site/', root), { recursive: true });
writeFileSync(new URL('site/index.html', root), html);
console.log(`README.md and site/index.html updated (${units().length} units).`);
