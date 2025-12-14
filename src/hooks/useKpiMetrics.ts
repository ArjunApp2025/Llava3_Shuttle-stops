import { useState, useEffect } from 'react';
import { Shuttle, KpiMetrics } from '../types';
import { TimelineOption } from '../components/KpiPanel';

// Base KPI values for different time periods (simulated historical data)
const getTimelineBaseValues = (timeline: TimelineOption): KpiMetrics => {
  switch (timeline) {
    case '15min':
      return {
        stopWaitMinutes: 5.8,
        busOccupancyPct: 68,
        onTimePct: 87,
        accessibilityCoveragePct: 92,
      };
    case '30min':
      return {
        stopWaitMinutes: 6.0,
        busOccupancyPct: 70,
        onTimePct: 85,
        accessibilityCoveragePct: 90,
      };
    case '1hour':
      return {
        stopWaitMinutes: 6.3,
        busOccupancyPct: 72,
        onTimePct: 83,
        accessibilityCoveragePct: 88,
      };
    case '2hours':
      return {
        stopWaitMinutes: 6.5,
        busOccupancyPct: 74,
        onTimePct: 81,
        accessibilityCoveragePct: 87,
      };
    case '4hours':
      return {
        stopWaitMinutes: 6.8,
        busOccupancyPct: 75,
        onTimePct: 79,
        accessibilityCoveragePct: 85,
      };
    case '24hours':
      return {
        stopWaitMinutes: 7.2,
        busOccupancyPct: 76,
        onTimePct: 77,
        accessibilityCoveragePct: 83,
      };
    default:
      return {
        stopWaitMinutes: 6.0,
        busOccupancyPct: 70,
        onTimePct: 85,
        accessibilityCoveragePct: 90,
      };
  }
};

export function useKpiMetrics(shuttles: Shuttle[], timeline: TimelineOption = '30min'): KpiMetrics {
  const baseValues = getTimelineBaseValues(timeline);
  
  const [kpi, setKpi] = useState<KpiMetrics>(baseValues);

  // Update base values when timeline changes
  useEffect(() => {
    const newBaseValues = getTimelineBaseValues(timeline);
    setKpi(newBaseValues);
  }, [timeline]);

  useEffect(() => {
    if (shuttles.length === 0) return;

    const currentBaseValues = getTimelineBaseValues(timeline);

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
        // Random walk for stop wait, centered around timeline base value
        const waitVariation = (Math.random() * 0.4 - 0.2);
        const newStopWait = Math.max(
          4,
          Math.min(10, currentBaseValues.stopWaitMinutes + waitVariation)
        );

        // Strong smoothing for on-time to prevent glitching
        const smoothedOnTime = prev.onTimePct * onTimeSmoothingFactor + rawOnTimePct * (1 - onTimeSmoothingFactor);

        // Blend current real-time values with timeline base values
        // Longer timelines have more weight on base values (historical average)
        const timelineWeight = timeline === '15min' ? 0.3 : timeline === '30min' ? 0.4 : timeline === '1hour' ? 0.5 : timeline === '2hours' ? 0.6 : timeline === '4hours' ? 0.7 : 0.8;

        return {
          stopWaitMinutes: prev.stopWaitMinutes * smoothingFactor + newStopWait * (1 - smoothingFactor),
          busOccupancyPct: 
            (prev.busOccupancyPct * smoothingFactor + avgOccupancy * (1 - smoothingFactor)) * (1 - timelineWeight) +
            currentBaseValues.busOccupancyPct * timelineWeight,
          onTimePct: 
            smoothedOnTime * (1 - timelineWeight) + 
            currentBaseValues.onTimePct * timelineWeight,
          accessibilityCoveragePct:
            (prev.accessibilityCoveragePct * smoothingFactor + accessibilityCoveragePct * (1 - smoothingFactor)) * (1 - timelineWeight) +
            currentBaseValues.accessibilityCoveragePct * timelineWeight,
        };
      });
    }, 3000); // Update every 3 seconds instead of on every shuttle change

    return () => clearInterval(updateInterval);
  }, [shuttles, timeline]);

  return kpi;
}

