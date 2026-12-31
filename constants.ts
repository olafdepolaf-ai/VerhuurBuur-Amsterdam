import { amsterdamMonth } from './permitPeriods';

export const CURRENT_YEAR = amsterdamMonth().year;

export const PERMIT_YEARS = Array.from({ length: 6 }, (_, i) => CURRENT_YEAR - i);
export const SEARCH_RADIUS_M = 200;
export const MIN_SEARCH_RADIUS_M = 50;
export const MAX_SEARCH_RADIUS_M = 10000;
// Approximate 200m in WGS84 degrees — triggers "Search here" button on map pan
export const MAP_MOVE_THRESHOLD_DEG = 0.002;
