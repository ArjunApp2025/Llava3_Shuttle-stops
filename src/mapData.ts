import { LatLngExpression } from 'leaflet';
import { Stop } from './types';

// Route coordinates forming a clean loop around LAX terminals
// This creates a smooth shuttle route that follows airport service roads
export const routeCoordinates: LatLngExpression[] = [
  // Start at T1
  [33.9416, -118.4085], // T1 – Arrivals
  // Smooth progression along terminals (eastward)
  [33.9422, -118.4078], // Between T1 and T3
  [33.9430, -118.4065], // T3 – Departures
  [33.9438, -118.4058], // Between T3 and T4
  [33.9445, -118.4050], // T4 area
  [33.9452, -118.4042], // Between T4 and T5
  [33.9460, -118.4035], // T6 – Center
  [33.9462, -118.4028], // Continue east
  // Turn south then west (around terminal loop)
  [33.9458, -118.4020], // South turn
  [33.9450, -118.4015], // Westward
  [33.9440, -118.4012], // Continue west
  // Head toward remote lots (southwest)
  [33.9430, -118.4015], // Southwest
  [33.9420, -118.4020], // Continue southwest
  [33.9410, -118.4030], // Further southwest
  [33.9405, -118.4045], // Turn toward parking
  [33.9402, -118.4060], // Approach parking area
  [33.9400, -118.4075], // Near parking
  [33.9398, -118.4090], // Economy Parking E / Remote Lot area
  [33.9395, -118.4095], // Ride Share / Remote Lot
  // Return to terminals (northeast)
  [33.9400, -118.4095], // Start return
  [33.9405, -118.4090], // Northeast
  [33.9410, -118.4088], // Continue northeast
  [33.9416, -118.4085], // Back to T1 (close loop)
];

// Stops positioned along the route (aligned with route coordinates)
export const stops: Stop[] = [
  {
    id: 'stop-1',
    order: 1,
    name: 'T1 – Arrivals',
    lat: 33.9416,
    lng: -118.4085,
  },
  {
    id: 'stop-2',
    order: 2,
    name: 'T3 – Departures',
    lat: 33.9430,
    lng: -118.4065,
  },
  {
    id: 'stop-3',
    order: 3,
    name: 'T6 – Center',
    lat: 33.9460,
    lng: -118.4035,
  },
  {
    id: 'stop-4',
    order: 4,
    name: 'Ride Share / Remote Lot',
    lat: 33.9395,
    lng: -118.4095,
  },
  {
    id: 'stop-5',
    order: 5,
    name: 'Economy Parking E',
    lat: 33.9400,
    lng: -118.4075, // Adjusted to be closer to route
  },
];

