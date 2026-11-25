// CommonJS consumers get the same default object, typed.
import metric = require('metricjs');

const meters: number = metric.kilometers(1).toMeters();
const viaConvert: number = metric.convert(1, 'km').to('m');
void meters;
void viaConvert;
