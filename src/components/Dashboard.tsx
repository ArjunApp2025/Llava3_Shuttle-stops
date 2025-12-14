import React from 'react';
import Header from './Header';
import ShuttleMap from './ShuttleMap';
import NextBusesPanel from './NextBusesPanel';
import PassengerProfilesPanel from './PassengerProfilesPanel';
import BaggageWidget from './BaggageWidget';
import KpiPanel from './KpiPanel';
import TrendsPanel from './TrendsPanel';
import { useSimulatedShuttles } from '../hooks/useSimulatedShuttles';
import { usePassengerProfiles } from '../hooks/usePassengerProfiles';
import { useBaggageStats } from '../hooks/useBaggageStats';
import { useKpiMetrics } from '../hooks/useKpiMetrics';
import { routeCoordinates, stops } from '../mapData';
import { TimePoint } from '../types';
import { LatLngExpression } from 'leaflet';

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
    const current = keyPoints[i];
    const next = keyPoints[(i + 1) % keyPoints.length]; // Wrap around for loop
    
    // Add the current key point
    interpolated.push(current);
    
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

// Initial 8 key route points (reduced from many points)
const initialKeyRoutePoints: LatLngExpression[] = [
  [33.9416, -118.4085], // T1 – Arrivals
  [33.9430, -118.4065], // T3 – Departures
  [33.9460, -118.4035], // T6 – Center
  [33.9450, -118.4015], // Westward turn
  [33.9420, -118.4020], // Southwest
  [33.9400, -118.4075], // Near parking
  [33.9395, -118.4095], // Ride Share / Remote Lot
  [33.9405, -118.4090], // Return northeast
];

const Dashboard: React.FC = () => {
  // Store only 8 key draggable points
  const [keyRoutePoints, setKeyRoutePoints] = React.useState<LatLngExpression[]>(initialKeyRoutePoints);
  
  // Interpolate smooth route from key points
  const smoothRoute = React.useMemo(() => interpolateRoute(keyRoutePoints, 3), [keyRoutePoints]);
  
  const { shuttles, lastUpdated } = useSimulatedShuttles(smoothRoute, stops, 4);
  const passengerSummary = usePassengerProfiles(shuttles);
  const baggage = useBaggageStats();
  const kpi = useKpiMetrics(shuttles);

  const favoriteStop = stops[0];
  
  // Find next shuttle to favorite stop
  const nextShuttleToFavorite = shuttles
    .filter(s => s.nextStopId === favoriteStop.id)
    .sort((a, b) => {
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
            route={smoothRoute}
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
            <KpiPanel kpi={kpi} />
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
