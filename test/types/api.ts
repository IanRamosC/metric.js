// Type-level tests: compiled with `npm run test:types`, never executed.
// Imports resolve to the built declarations through the package's own "exports".
import metric, { version } from 'metricjs';

const v: string = version;
const w: string = metric.version;
void v;
void w;
