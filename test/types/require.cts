// CommonJS consumers get the same default object and the public types.
import metric = require('metricjs');
import { type UnitKey, type FluentQuantity } from 'metricjs';

const meters: number = metric.kilometers(1).toMeters();
const viaConvert: number = metric.convert(1, 'km').to('m');
const unit: UnitKey<'length'> = 'mi';
const quantity: FluentQuantity<'length'> = metric.convert(1, unit);
const namespaced: metric.Dimension = 'mass';
// @ts-expect-error: kg is not a length unit
const wrong: UnitKey<'length'> = 'kg';
void meters;
void viaConvert;
void quantity;
void namespaced;
void wrong;
