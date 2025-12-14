import { useState, useEffect } from 'react';
import { BaggageStats } from '../types';

export function useBaggageStats(): BaggageStats {
  const [stats, setStats] = useState<BaggageStats>({
    totalBags: 300,
    oversizedBags: 12,
    anomalyFlags: [],
  });

  useEffect(() => {
    // Initialize with some anomalies to start
    setStats(prev => ({
      ...prev,
      anomalyFlags: [
        {
          id: 'anomaly-initial-1',
          message: 'Unattended bag detected at T3 – near shelter',
          ageMinutes: 2.5,
        },
        {
          id: 'anomaly-initial-2',
          message: 'High baggage density at T6',
          ageMinutes: 1.0,
        },
      ],
    }));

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

        // Add new anomalies more frequently (50% chance, up to 8 anomalies)
        let newAnomalies = [...updatedAnomalies];
        if (Math.random() < 0.5 && newAnomalies.length < 8) {
          const locations = [
            'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 
            'TBIT', 'Economy Parking', 'Remote Lot', 'Theme Building',
            'East CTA', 'West CTA', 'Intermodal Facility'
          ];
          const messages = [
            'Unattended bag detected at {location} – near shelter',
            'High baggage density at {location}',
            'Suspicious bag pattern at {location}',
            'Oversized bag accumulation at {location}',
            'Bag left unattended for >10 min at {location}',
            'Unusual baggage movement detected at {location}',
            'Multiple bags blocking walkway at {location}',
            'Baggage detection system alert at {location}',
            'Potential security concern at {location}',
            'Baggage overflow at {location}',
            'Irregular bag placement at {location}',
            'High-risk baggage pattern at {location}',
          ];
          const location = locations[Math.floor(Math.random() * locations.length)];
          const message = messages[Math.floor(Math.random() * messages.length)].replace(
            '{location}',
            location
          );

          newAnomalies.push({
            id: `anomaly-${Date.now()}-${Math.random()}`,
            message,
            ageMinutes: 0,
          });
        }

        // Sometimes add multiple anomalies at once (20% chance)
        if (Math.random() < 0.2 && newAnomalies.length < 6) {
          const locations = [
            'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 
            'TBIT', 'Economy Parking', 'Remote Lot', 'Theme Building',
            'East CTA', 'West CTA', 'Intermodal Facility'
          ];
          const messages = [
            'Unattended bag detected at {location} – near shelter',
            'High baggage density at {location}',
            'Suspicious bag pattern at {location}',
            'Oversized bag accumulation at {location}',
            'Bag left unattended for >10 min at {location}',
          ];
          const location = locations[Math.floor(Math.random() * locations.length)];
          const message = messages[Math.floor(Math.random() * messages.length)].replace(
            '{location}',
            location
          );

          newAnomalies.push({
            id: `anomaly-${Date.now()}-${Math.random()}`,
            message,
            ageMinutes: 0,
          });
        }

        // Remove anomalies older than 45 minutes (increased from 30 to show more)
        newAnomalies = newAnomalies.filter(a => a.ageMinutes < 45);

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



