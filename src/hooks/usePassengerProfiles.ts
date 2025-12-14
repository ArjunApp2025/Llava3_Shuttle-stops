import { useState, useEffect } from 'react';
import { Shuttle, PassengerProfileSummary } from '../types';

export function usePassengerProfiles(shuttles: Shuttle[]): PassengerProfileSummary {
  const [summary, setSummary] = useState<PassengerProfileSummary>({
    employeesCount: 0,
    passengersCount: 0,
    wheelchairRidersCount: 0,
    intervalLabel: 'Last 15 min',
  });

  useEffect(() => {
    if (shuttles.length === 0) return;

    // Smoothing factor to prevent wild jumps
    const smoothingFactor = 0.7;

    // Calculate total onboard count
    const totalOnboard = shuttles.reduce((sum, shuttle) => sum + shuttle.onboardCount, 0);

    // Use a stable ratio for employees vs passengers (30-50% employees)
    // Base ratio around 40%, with slight variation
    const employeeRatio = 0.4 + (Math.sin(Date.now() / 100000) * 0.1); // Slow variation
    const employeesCount = Math.round(totalOnboard * employeeRatio);
    const passengersCount = totalOnboard - employeesCount;

    // Count wheelchair riders from shuttles with wheelchair onboard
    const wheelchairRidersCount = shuttles.filter(
      s => s.wheelchairOnboard
    ).length;

    setSummary(prev => ({
      employeesCount: Math.round(
        prev.employeesCount * smoothingFactor + employeesCount * (1 - smoothingFactor)
      ),
      passengersCount: Math.round(
        prev.passengersCount * smoothingFactor + passengersCount * (1 - smoothingFactor)
      ),
      wheelchairRidersCount: Math.round(
        prev.wheelchairRidersCount * smoothingFactor + wheelchairRidersCount * (1 - smoothingFactor)
      ),
      intervalLabel: 'Last 15 min',
    }));
  }, [shuttles]);

  return summary;
}



