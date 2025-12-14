/**
 * LAX Shuttle Route Configuration
 * 
 * This file defines the shuttle route using exact coordinates from LAX bus stops.
 * The route connects all terminals and shuttle stops along World Way.
 * 
 * Coordinates are based on official LAX bus stop locations.
 * 
 * To modify the route:
 * 1. Add/remove points in laxRoutePoints array
 * 2. Ensure the route forms a closed loop (last point should be near first)
 * 3. Update stop coordinates in laxStops to match terminal locations
 * 4. Verify routePointId references in stops point to nearest route point
 */

export type RoutePoint = {
  id: string;
  lat: number;
  lng: number;
  label?: string; // Optional label for notable points
};

export type ShuttleStop = {
  id: string;
  name: string;     // e.g. "T1 · Arrivals"
  code: string;     // e.g. "T1A"
  lat: number;
  lng: number;
  routePointId: string; // ID of nearest RoutePoint on the loop
  order: number;    // Order in the loop (1, 2, 3, ...)
};

/**
 * Route points that connect all LAX shuttle stops.
 * The route follows World Way from T1 to T8, then connects to other stops and loops back.
 */
export const laxRoutePoints: RoutePoint[] = [
  // Terminal 1 - Start
  { id: "rp-001", lat: 33.94279, lng: -118.40894, label: "T1" },
  { id: "rp-002", lat: 33.94295, lng: -118.40850 },
  { id: "rp-003", lat: 33.94315, lng: -118.40800 },
  
  // Terminal 2
  { id: "rp-004", lat: 33.94330, lng: -118.40760, label: "T2_approach" },
  { id: "rp-005", lat: 33.94366, lng: -118.40720, label: "T2" },
  { id: "rp-006", lat: 33.94390, lng: -118.40680 },
  
  // Terminal 3
  { id: "rp-007", lat: 33.94420, lng: -118.40620, label: "T3_approach" },
  { id: "rp-008", lat: 33.94455, lng: -118.40540, label: "T3" },
  { id: "rp-009", lat: 33.94480, lng: -118.40480 },
  
  // Terminal 4
  { id: "rp-010", lat: 33.94510, lng: -118.40420, label: "T4_approach" },
  { id: "rp-011", lat: 33.94545, lng: -118.40375, label: "T4" },
  { id: "rp-012", lat: 33.94570, lng: -118.40320 },
  
  // Terminal 5
  { id: "rp-013", lat: 33.94580, lng: -118.40260, label: "T5_approach" },
  { id: "rp-014", lat: 33.94595, lng: -118.40190, label: "T5" },
  { id: "rp-015", lat: 33.94610, lng: -118.40130 },
  
  // Terminal 6
  { id: "rp-016", lat: 33.94620, lng: -118.40060, label: "T6_approach" },
  { id: "rp-017", lat: 33.94630, lng: -118.40010, label: "T6" },
  { id: "rp-018", lat: 33.94640, lng: -118.39960 },
  
  // Terminal 7
  { id: "rp-019", lat: 33.94650, lng: -118.39900, label: "T7_approach" },
  { id: "rp-020", lat: 33.94665, lng: -118.39840, label: "T7" },
  { id: "rp-021", lat: 33.94680, lng: -118.39780 },
  
  // Terminal 8
  { id: "rp-022", lat: 33.94690, lng: -118.39720, label: "T8_approach" },
  { id: "rp-023", lat: 33.94695, lng: -118.39685, label: "T8" },
  { id: "rp-024", lat: 33.94700, lng: -118.39650 },
  
  // Economy Parking / Intermodal Shuttle Stop
  { id: "rp-025", lat: 33.94680, lng: -118.39600, label: "Economy_approach" },
  { id: "rp-026", lat: 33.94590, lng: -118.39520, label: "Economy_Parking" },
  { id: "rp-027", lat: 33.94500, lng: -118.39550 },
  
  // Employee / Landside Shuttle Stop – East CTA
  { id: "rp-028", lat: 33.94450, lng: -118.39600, label: "East_CTA_approach" },
  { id: "rp-029", lat: 33.94410, lng: -118.39985, label: "East_CTA" },
  { id: "rp-030", lat: 33.94430, lng: -118.40050 },
  
  // Central Terminal Area – Theme Building Shuttle Stop
  { id: "rp-031", lat: 33.94450, lng: -118.40120, label: "Theme_approach" },
  { id: "rp-032", lat: 33.94485, lng: -118.40195, label: "Theme_Building" },
  { id: "rp-033", lat: 33.94500, lng: -118.40250 },
  
  // Employee / Landside Shuttle Stop – West CTA
  { id: "rp-034", lat: 33.94450, lng: -118.40350, label: "West_CTA_approach" },
  { id: "rp-035", lat: 33.94420, lng: -118.40495, label: "West_CTA" },
  { id: "rp-036", lat: 33.94400, lng: -118.40550 },
  
  // Loop back to Terminal 1
  { id: "rp-037", lat: 33.94380, lng: -118.40620 },
  { id: "rp-038", lat: 33.94360, lng: -118.40680 },
  { id: "rp-039", lat: 33.94340, lng: -118.40740 },
  { id: "rp-040", lat: 33.94320, lng: -118.40800 },
  { id: "rp-041", lat: 33.94300, lng: -118.40850 },
  { id: "rp-042", lat: 33.94290, lng: -118.40870, label: "Loop_close" },
  // Close the loop
  { id: "rp-043", lat: 33.94279, lng: -118.40894, label: "T1_complete" },
];

/**
 * Shuttle stops using exact coordinates from LAX bus stop data.
 */
export const laxStops: ShuttleStop[] = [
  {
    id: "stop-t1",
    name: "Terminal 1 Shuttle / APM Bus Stop",
    code: "T1",
    lat: 33.94279,
    lng: -118.40894,
    routePointId: "rp-001",
    order: 1,
  },
  {
    id: "stop-t2",
    name: "Terminal 2 Shuttle / APM Bus Stop",
    code: "T2",
    lat: 33.94366,
    lng: -118.40720,
    routePointId: "rp-005",
    order: 2,
  },
  {
    id: "stop-t3",
    name: "Terminal 3 Shuttle / APM Bus Stop",
    code: "T3",
    lat: 33.94455,
    lng: -118.40540,
    routePointId: "rp-008",
    order: 3,
  },
  {
    id: "stop-t4",
    name: "Terminal 4 Shuttle / APM Bus Stop",
    code: "T4",
    lat: 33.94545,
    lng: -118.40375,
    routePointId: "rp-011",
    order: 4,
  },
  {
    id: "stop-t5",
    name: "Terminal 5 Shuttle / APM Bus Stop",
    code: "T5",
    lat: 33.94595,
    lng: -118.40190,
    routePointId: "rp-014",
    order: 5,
  },
  {
    id: "stop-t6",
    name: "Terminal 6 Shuttle / APM Bus Stop",
    code: "T6",
    lat: 33.94630,
    lng: -118.40010,
    routePointId: "rp-017",
    order: 6,
  },
  {
    id: "stop-t7",
    name: "Terminal 7 Shuttle / APM Bus Stop",
    code: "T7",
    lat: 33.94665,
    lng: -118.39840,
    routePointId: "rp-020",
    order: 7,
  },
  {
    id: "stop-t8",
    name: "Terminal 8 Shuttle / APM Bus Stop",
    code: "T8",
    lat: 33.94695,
    lng: -118.39685,
    routePointId: "rp-023",
    order: 8,
  },
  {
    id: "stop-theme",
    name: "Central Terminal Area – Theme Building Shuttle Stop",
    code: "THEME",
    lat: 33.94485,
    lng: -118.40195,
    routePointId: "rp-032",
    order: 9,
  },
  {
    id: "stop-economy",
    name: "Economy Parking / Intermodal Shuttle Stop",
    code: "ECONOMY",
    lat: 33.94590,
    lng: -118.39520,
    routePointId: "rp-026",
    order: 10,
  },
  {
    id: "stop-east-cta",
    name: "Employee / Landside Shuttle Stop – East CTA",
    code: "EAST_CTA",
    lat: 33.94410,
    lng: -118.39985,
    routePointId: "rp-029",
    order: 11,
  },
  {
    id: "stop-west-cta",
    name: "Employee / Landside Shuttle Stop – West CTA",
    code: "WEST_CTA",
    lat: 33.94420,
    lng: -118.40495,
    routePointId: "rp-035",
    order: 12,
  },
];

/**
 * Helper function to convert RoutePoint[] to LatLngExpression[] for Leaflet
 */
export function routePointsToLatLng(routePoints: RoutePoint[]): [number, number][] {
  return routePoints.map(rp => [rp.lat, rp.lng]);
}

/**
 * Helper function to find a route point by ID
 */
export function findRoutePointById(id: string): RoutePoint | undefined {
  return laxRoutePoints.find(rp => rp.id === id);
}

/**
 * Helper function to find a stop by ID
 */
export function findStopById(id: string): ShuttleStop | undefined {
  return laxStops.find(stop => stop.id === id);
}

/**
 * Helper function to get the route point associated with a stop
 */
export function getRoutePointForStop(stop: ShuttleStop): RoutePoint | undefined {
  return findRoutePointById(stop.routePointId);
}
