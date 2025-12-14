import { useState, useEffect, useRef } from 'react';
import { LatLngExpression } from 'leaflet';
import { Stop, Shuttle } from '../types';

// Helper to ensure LatLngExpression is a tuple [number, number]
function asTuple(expr: LatLngExpression): [number, number] {
  if (Array.isArray(expr)) {
    return [expr[0], expr[1]];
  }
  return [expr.lat, expr.lng];
}

// Helper to calculate distance between two lat/lng points (Haversine formula, simplified)
function distance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Interpolate position along route based on t [0, 1)
function interpolateRoute(route: LatLngExpression[], t: number): [number, number] {
  if (route.length === 0) return [0, 0];
  if (t < 0) t = 0;
  if (t >= 1) t = 1 - 1e-10; // Just below 1 to stay in bounds

  // Calculate total route length and segment lengths
  const segmentLengths: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < route.length; i++) {
    const current = asTuple(route[i]);
    const next = asTuple(route[(i + 1) % route.length]);
    const segLen = distance(current[0], current[1], next[0], next[1]);
    segmentLengths.push(segLen);
    totalLength += segLen;
  }

  // Find which segment we're in
  let accumulated = 0;
  const targetDistance = t * totalLength;

  for (let i = 0; i < segmentLengths.length; i++) {
    if (accumulated + segmentLengths[i] >= targetDistance) {
      // Interpolate within this segment
      const segmentT = (targetDistance - accumulated) / segmentLengths[i];
      const current = asTuple(route[i]);
      const next = asTuple(route[(i + 1) % route.length]);
      const lat = current[0] + (next[0] - current[0]) * segmentT;
      const lng = current[1] + (next[1] - current[1]) * segmentT;
      return [lat, lng];
    }
    accumulated += segmentLengths[i];
  }

  // Fallback to last point
  const last = asTuple(route[route.length - 1]);
  return [last[0], last[1]];
}

// Find nearest stop ahead along the route
function findNextStop(
  route: LatLngExpression[],
  stops: Stop[],
  currentT: number
): string {
  const [currentLat, currentLng] = interpolateRoute(route, currentT);
  let minDistance = Infinity;
  let nearestStopId = stops[0].id;

  // Check stops ahead (wrapping around)
  for (const stop of stops) {
    const stopT = findStopT(route, stop);
    let distanceAlongRoute = stopT - currentT;
    if (distanceAlongRoute < 0) distanceAlongRoute += 1; // Wrap around

    const directDistance = distance(currentLat, currentLng, stop.lat, stop.lng);
    if (directDistance < minDistance && distanceAlongRoute < 0.3) {
      minDistance = directDistance;
      nearestStopId = stop.id;
    }
  }

  return nearestStopId;
}

// Find approximate t value for a stop (simplified: nearest point on route)
function findStopT(route: LatLngExpression[], stop: Stop): number {
  let minDist = Infinity;
  let bestT = 0;

  for (let i = 0; i < route.length; i++) {
    const t = i / route.length;
    const [lat, lng] = interpolateRoute(route, t);
    const dist = distance(lat, lng, stop.lat, stop.lng);
    if (dist < minDist) {
      minDist = dist;
      bestT = t;
    }
  }
  return bestT;
}

interface ShuttleState {
  id: string;
  t: number; // Position along route [0, 1)
  speedKph: number;
  capacity: number;
  occupancyPct: number;
  wheelchairCapacity: boolean;
  wheelchairOnboard: boolean;
  status: 'ON_TIME' | 'EARLY' | 'LATE';
}

export function useSimulatedShuttles(
  route: LatLngExpression[],
  stops: Stop[],
  busCount: number = 4,
  updateIntervalMs: number = 1500
): { shuttles: Shuttle[]; lastUpdated: string } {
  const [shuttles, setShuttles] = useState<Shuttle[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toISOString());
  const stateRef = useRef<ShuttleState[]>([]);

  // Initialize shuttle states
  useEffect(() => {
    if (stateRef.current.length === 0 && route.length > 0) {
      stateRef.current = Array.from({ length: busCount }, (_, i) => ({
        id: `shuttle-${i + 1}`,
        t: i / busCount, // Distribute shuttles evenly along route
        speedKph: 25 + Math.random() * 10, // 25-35 km/h
        capacity: 60,
        occupancyPct: 40 + Math.random() * 50, // 40-90%
        wheelchairCapacity: Math.random() > 0.3, // 70% have wheelchair capacity
        wheelchairOnboard: Math.random() > 0.8, // 20% have wheelchair onboard
        status: Math.random() > 0.2 ? 'ON_TIME' : Math.random() > 0.5 ? 'LATE' : 'EARLY',
      }));
    }
  }, [busCount, route.length]);

  useEffect(() => {
    if (route.length === 0 || stops.length === 0) return;

    const interval = setInterval(() => {
      setShuttles(_prevShuttles => {
        const routeLengthKm = calculateRouteLength(route);
        
        return stateRef.current.map(state => {
          // Advance position based on speed
          const distanceKm = (state.speedKph * updateIntervalMs) / (1000 * 3600);
          const deltaT = distanceKm / routeLengthKm;
          state.t = (state.t + deltaT) % 1; // Wrap around

          // Update occupancy with random walk (clamp 5-98)
          state.occupancyPct = Math.max(
            5,
            Math.min(98, state.occupancyPct + (Math.random() * 4 - 2))
          );

          // Occasionally change status (reduced frequency to prevent glitching)
          if (Math.random() < 0.05) { // Reduced from 0.1 to 0.05 (5% chance instead of 10%)
            state.status = Math.random() > 0.75 ? 'ON_TIME' : Math.random() > 0.5 ? 'LATE' : 'EARLY';
          }

          // Update wheelchair onboard status occasionally
          if (Math.random() < 0.15) {
            state.wheelchairOnboard = state.wheelchairCapacity && Math.random() > 0.7;
          }

          // Get current position
          const [lat, lng] = interpolateRoute(route, state.t);
          const nextStopId = findNextStop(route, stops, state.t);

          return {
            id: state.id,
            lat,
            lng,
            occupancyPct: Math.round(state.occupancyPct),
            onboardCount: Math.round((state.occupancyPct / 100) * state.capacity),
            capacity: state.capacity,
            nextStopId,
            wheelchairCapacity: state.wheelchairCapacity,
            wheelchairOnboard: state.wheelchairOnboard,
            status: state.status,
            lastUpdated: new Date().toISOString(),
          };
        });
      });

      setLastUpdated(new Date().toISOString());
    }, updateIntervalMs);

    return () => clearInterval(interval);
  }, [route, stops, updateIntervalMs]);

  return { shuttles, lastUpdated };
}

// Calculate approximate route length in km
function calculateRouteLength(route: LatLngExpression[]): number {
  let total = 0;
  for (let i = 0; i < route.length; i++) {
    const current = asTuple(route[i]);
    const next = asTuple(route[(i + 1) % route.length]);
    total += distance(current[0], current[1], next[0], next[1]);
  }
  return total;
}

