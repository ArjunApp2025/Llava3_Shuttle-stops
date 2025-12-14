// Type definitions for LAX Shuttle Stops Dashboard

export type Stop = {
  id: string;
  order: number;
  name: string;
  lat: number;
  lng: number;
};

export type ShuttleStatus = 'ON_TIME' | 'EARLY' | 'LATE';

export type Shuttle = {
  id: string;
  lat: number;
  lng: number;
  occupancyPct: number;        // 0-100
  onboardCount: number;
  capacity: number;
  nextStopId: string;
  wheelchairCapacity: boolean;
  wheelchairOnboard: boolean;
  status: ShuttleStatus;
  lastUpdated: string;         // ISO string
};

export type PassengerProfileSummary = {
  employeesCount: number;
  passengersCount: number;
  wheelchairRidersCount: number;
  intervalLabel: string;       // e.g. "Last 15 min"
};

export type BaggageStats = {
  totalBags: number;
  oversizedBags: number;
  anomalyFlags: {
    id: string;
    message: string;
    ageMinutes: number;
  }[];
};

export type KpiMetrics = {
  stopWaitMinutes: number;           // avg wait in minutes
  busOccupancyPct: number;           // avg occupancy %
  onTimePct: number;                 // %
  accessibilityCoveragePct: number;  // %
};

export type TimePoint = {
  label: string;
  value: number;
};
