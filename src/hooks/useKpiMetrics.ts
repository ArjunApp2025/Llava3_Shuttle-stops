import { useState, useEffect } from 'react';
import { Shuttle, KpiMetrics } from '../types';

export function useKpiMetrics(shuttles: Shuttle[]): KpiMetrics {
  const [kpi, setKpi] = useState<KpiMetrics>({
    stopWaitMinutes: 6.0,
    busOccupancyPct: 70,
    onTimePct: 85,
    accessibilityCoveragePct: 90,
  });

  useEffect(() => {
    if (shuttles.length === 0) return;

    // Use a debounced update - only update every few seconds
    const updateInterval = setInterval(() => {
      const smoothingFactor = 0.8;
      const onTimeSmoothingFactor = 0.95; // Much stronger smoothing for on-time

      // Calculate average occupancy
      const avgOccupancy =
        shuttles.reduce((sum, s) => sum + s.occupancyPct, 0) / shuttles.length;

      // Calculate on-time percentage with averaging over multiple samples
      const onTimeCount = shuttles.filter(s => s.status === 'ON_TIME').length;
      const rawOnTimePct = (onTimeCount / shuttles.length) * 100;

      // Calculate accessibility coverage
      const wheelchairCapableCount = shuttles.filter(s => s.wheelchairCapacity).length;
      const accessibilityCoveragePct = (wheelchairCapableCount / shuttles.length) * 100;

      setKpi(prev => {
        // Random walk for stop wait (4-10 minutes)
        const newStopWait = Math.max(
          4,
          Math.min(10, prev.stopWaitMinutes + (Math.random() * 0.4 - 0.2))
        );

        // Strong smoothing for on-time to prevent glitching
        const smoothedOnTime = prev.onTimePct * onTimeSmoothingFactor + rawOnTimePct * (1 - onTimeSmoothingFactor);

        return {
          stopWaitMinutes: prev.stopWaitMinutes * smoothingFactor + newStopWait * (1 - smoothingFactor),
          busOccupancyPct: prev.busOccupancyPct * smoothingFactor + avgOccupancy * (1 - smoothingFactor),
          onTimePct: smoothedOnTime, // Use heavily smoothed value
          accessibilityCoveragePct:
            prev.accessibilityCoveragePct * smoothingFactor +
            accessibilityCoveragePct * (1 - smoothingFactor),
        };
      });
    }, 3000); // Update every 3 seconds instead of on every shuttle change

    return () => clearInterval(updateInterval);
  }, [shuttles]);

  return kpi;
}

