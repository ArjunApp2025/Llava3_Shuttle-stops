import React from 'react';
import Header from './Header';
import ShuttleMap from './ShuttleMap';
import NextBusesPanel from './NextBusesPanel';
import PassengerProfilesPanel from './PassengerProfilesPanel';
import BaggageWidget from './BaggageWidget';
import KpiPanel, { TimelineOption } from './KpiPanel';
import TrendsPanel from './TrendsPanel';
import { useSimulatedShuttles } from '../hooks/useSimulatedShuttles';
import { usePassengerProfiles } from '../hooks/usePassengerProfiles';
import { useBaggageStats } from '../hooks/useBaggageStats';
import { useKpiMetrics } from '../hooks/useKpiMetrics';
import { stops } from '../mapData';
import { laxRoutePoints, routePointsToLatLng } from '../config/laxRoute';
import { TimePoint } from '../types';
import { LatLngExpression } from 'leaflet';

// Helper to ensure LatLngExpression is a tuple [number, number]
function asTuple(expr: LatLngExpression): [number, number] {
  if (Array.isArray(expr)) {
    return [expr[0], expr[1]];
  }
  return [expr.lat, expr.lng];
}

// Generate trend data (simplified - in production this would come from a hook or API)
function generateOnTimeTrend(kpi: { onTimePct: number }): TimePoint[] {
  const now = new Date();
  const trend: TimePoint[] = [];
  for (let i = 7; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60 * 1000);
    trend.push({
      label: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: kpi.onTimePct + (Math.random() * 10 - 5), // Small variation around current KPI
    });
  }
  return trend;
}

function generateAvgWaitPerStop(
  stops: { id: string }[],
  kpi: { stopWaitMinutes: number }
): { stopId: string; waitMinutes: number }[] {
  return stops.map(stop => ({
    stopId: stop.id,
    waitMinutes: kpi.stopWaitMinutes + (Math.random() * 4 - 2), // Variation around KPI
  }));
}

// Interpolate smooth route between key points
function interpolateRoute(keyPoints: LatLngExpression[], segmentsPerSegment: number = 3): LatLngExpression[] {
  if (keyPoints.length < 2) return keyPoints;
  
  const interpolated: LatLngExpression[] = [];
  
  for (let i = 0; i < keyPoints.length; i++) {
    const current = asTuple(keyPoints[i]);
    const next = asTuple(keyPoints[(i + 1) % keyPoints.length]); // Wrap around for loop
    
    // Add the current key point
    interpolated.push([current[0], current[1]]);
    
    // Interpolate between current and next
    for (let j = 1; j < segmentsPerSegment; j++) {
      const t = j / segmentsPerSegment;
      const lat = current[0] + (next[0] - current[0]) * t;
      const lng = current[1] + (next[1] - current[1]) * t;
      interpolated.push([lat, lng]);
    }
  }
  
  return interpolated;
}

// Extract key route points for editing (major stops)
// These are key stops that can be modified via the route editor
function extractKeyRoutePoints(routePoints: typeof laxRoutePoints): LatLngExpression[] {
  // Extract key stops for editing: T1, T4, T8, Economy Parking, Theme Building
  const keyPointIds = [
    'rp-001', // T1
    'rp-011', // T4
    'rp-023', // T8
    'rp-026', // Economy Parking
    'rp-032', // Theme Building
  ];
  
  return keyPointIds.map(id => {
    const point = routePoints.find(rp => rp.id === id);
    return point ? [point.lat, point.lng] : [0, 0];
  }).filter(p => p[0] !== 0 || p[1] !== 0) as LatLngExpression[];
}

// Get the full detailed route from config
const fullRoute = routePointsToLatLng(laxRoutePoints);

// Initial key route points for editing (extracted from full route)
const initialKeyRoutePoints = extractKeyRoutePoints(laxRoutePoints);

const Dashboard: React.FC = () => {
  // Store key route points for editing (one per terminal)
  const [keyRoutePoints, setKeyRoutePoints] = React.useState<LatLngExpression[]>(initialKeyRoutePoints);
  
  // Use the full detailed route from LAX config for display and simulation
  // The route editor modifies key points, but we use the full route for accuracy
  const displayRoute = React.useMemo(() => {
    // If key points have been modified, interpolate a route from them
    // Otherwise, use the full detailed route from config
    const hasModifications = keyRoutePoints.some((kp, i) => {
      const initial = initialKeyRoutePoints[i];
      if (!initial) return false;
      const kpTuple = asTuple(kp);
      const initTuple = asTuple(initial);
      return Math.abs(kpTuple[0] - initTuple[0]) > 0.0001 || Math.abs(kpTuple[1] - initTuple[1]) > 0.0001;
    });
    
    if (hasModifications) {
      // User has edited the route - interpolate from key points
      return interpolateRoute(keyRoutePoints, 8); // More segments for smoother curve
    } else {
      // Use the full detailed route from config
      return fullRoute;
    }
  }, [keyRoutePoints]);
  
  const { shuttles, lastUpdated } = useSimulatedShuttles(displayRoute, stops, 4);
  const passengerSummary = usePassengerProfiles(shuttles);
  const baggage = useBaggageStats();

  // Timeline state for KPI panel
  const [kpiTimeline, setKpiTimeline] = React.useState<TimelineOption>('30min');
  
  // Pass timeline to KPI hook so values adjust based on selected time period
  const kpi = useKpiMetrics(shuttles, kpiTimeline);

  const favoriteStop = stops[0];
  
  // Find next shuttle to favorite stop
  const nextShuttleToFavorite = shuttles
    .filter(s => s.nextStopId === favoriteStop.id)
    .sort(() => {
      // Simple ETA estimate (in real app, calculate from route distance)
      return Math.random() - 0.5;
    })[0];
  
  const nextShuttleEtaMinutes = nextShuttleToFavorite
    ? Math.floor(Math.random() * 10) + 1
    : null;

  const onTimeTrend = React.useMemo(() => generateOnTimeTrend(kpi), [kpi.onTimePct]);
  const avgWaitPerStop = React.useMemo(() => generateAvgWaitPerStop(stops, kpi), [kpi.stopWaitMinutes]);

  return (
    <div className="h-screen flex flex-col bg-[#0a1628]">
      <Header lastUpdated={lastUpdated} />
      <main className="flex-1 flex gap-4 px-4 pb-4 overflow-hidden bg-[#0a1628]">
        {/* Left Column: Shuttle Stops Map - 1/3 width (half of previous 2/3) */}
        <div className="w-1/3 rounded-lg bg-[#1a2332] shadow-xl border-l-4 border-[#3b82f6] border border-slate-700 overflow-hidden">
          <ShuttleMap
            shuttles={shuttles}
            stops={stops}
            route={displayRoute}
            keyRoutePoints={keyRoutePoints}
            onKeyRoutePointsUpdate={setKeyRoutePoints}
            lastUpdated={lastUpdated}
            favoriteStop={favoriteStop}
            nextShuttleEtaMinutes={nextShuttleEtaMinutes}
          />
        </div>

        {/* Right Side: Middle and Right Panels - 2/3 width total */}
        <div className="w-2/3 flex gap-3 overflow-hidden">
          {/* Middle Column: Bus Schedules, Passenger Profile, Baggage Detection */}
          <div className="w-1/2 flex flex-col gap-3 pr-1 overflow-hidden">
            <div className="flex-[2] min-h-0">
              <NextBusesPanel shuttles={shuttles} stops={stops} />
            </div>
            <div className="flex-1 min-h-0">
              <PassengerProfilesPanel summary={passengerSummary} />
            </div>
            <div className="flex-1 min-h-0">
              <BaggageWidget baggage={baggage} />
            </div>
          </div>

          {/* Right Column: Service KPIs and Trends */}
          <div className="w-1/2 flex flex-col gap-3 overflow-y-auto pr-1">
            <KpiPanel kpi={kpi} timeline={kpiTimeline} onTimelineChange={setKpiTimeline} />
            <TrendsPanel
              onTimeTrend={onTimeTrend}
              avgWaitPerStop={avgWaitPerStop}
              stops={stops}
              kpi={kpi}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
