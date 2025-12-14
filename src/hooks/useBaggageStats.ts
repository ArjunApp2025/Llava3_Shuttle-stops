import { useState, useEffect } from 'react';
import { BaggageStats } from '../types';

export function useBaggageStats(): BaggageStats {
  const [stats, setStats] = useState<BaggageStats>({
    totalBags: 300,
    oversizedBags: 12,
    anomalyFlags: [],
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        // Random walk for total bags (250-400 range)
        const newTotalBags = Math.max(
          250,
          Math.min(400, prev.totalBags + Math.floor(Math.random() * 10 - 5))
        );

        // Random walk for oversized bags (8-20 range)
        const newOversizedBags = Math.max(
          8,
          Math.min(20, prev.oversizedBags + Math.floor(Math.random() * 3 - 1))
        );

        // Update anomaly ages
        const updatedAnomalies = prev.anomalyFlags.map(flag => ({
          ...flag,
          ageMinutes: flag.ageMinutes + 0.25, // Increment by 15 seconds (0.25 min)
        }));

        // Occasionally add new anomaly (10% chance)
        let newAnomalies = [...updatedAnomalies];
        if (Math.random() < 0.1 && newAnomalies.length < 3) {
          const locations = ['T1', 'T3', 'T4', 'T6', 'Economy Parking', 'Remote Lot'];
          const messages = [
            'Unattended bag detected at {location} – near shelter',
            'High baggage density at {location}',
            'Suspicious bag pattern at {location}',
          ];
          const location = locations[Math.floor(Math.random() * locations.length)];
          const message = messages[Math.floor(Math.random() * messages.length)].replace(
            '{location}',
            location
          );

          newAnomalies.push({
            id: `anomaly-${Date.now()}`,
            message,
            ageMinutes: 0,
          });
        }

        // Remove anomalies older than 30 minutes
        newAnomalies = newAnomalies.filter(a => a.ageMinutes < 30);

        return {
          totalBags: newTotalBags,
          oversizedBags: newOversizedBags,
          anomalyFlags: newAnomalies,
        };
      });
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return stats;
}



