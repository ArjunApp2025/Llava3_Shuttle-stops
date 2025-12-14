/**
 * @deprecated This file is kept for backward compatibility.
 * New code should import directly from '../config/laxRoute'.
 * 
 * This file re-exports the route and stops from the new LAX route configuration.
 */

import { LatLngExpression } from 'leaflet';
import { Stop } from './types';
import { 
  laxRoutePoints, 
  laxStops, 
  routePointsToLatLng 
} from './config/laxRoute';

/**
 * Route coordinates forming the inner terminal loop around LAX terminals T1-T8.
 * This is derived from the detailed route configuration in laxRoute.ts.
 * 
 * @deprecated Use laxRoutePoints and routePointsToLatLng() from '../config/laxRoute' instead.
 */
export const routeCoordinates: LatLngExpression[] = routePointsToLatLng(laxRoutePoints);

/**
 * Stops positioned along the route at each terminal.
 * 
 * @deprecated Use laxStops from '../config/laxRoute' instead.
 */
export const stops: Stop[] = laxStops.map(stop => ({
  id: stop.id,
  order: stop.order,
  name: stop.name,
  lat: stop.lat,
  lng: stop.lng,
}));

