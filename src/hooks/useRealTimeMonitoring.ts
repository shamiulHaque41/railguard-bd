/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TrainCrossing, MOCK_CROSSINGS, SensorData } from '../types';

export function useRealTimeMonitoring() {
  const [crossings, setCrossings] = useState<TrainCrossing[]>(MOCK_CROSSINGS);
  const [activeAlerts, setActiveAlerts] = useState<string[]>([]);
  const [history, setHistory] = useState<SensorData[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCrossings((prev) =>
        prev.map((crossing) => {
          // Randomly simulate train approach
          const isTrainApproaching = Math.random() > 0.85;
          const newStatus = isTrainApproaching ? 'DANGER' : Math.random() > 0.9 ? 'WARNING' : 'SAFE';
          const newGateStatus = newStatus === 'DANGER' ? 'CLOSED' : newStatus === 'WARNING' ? 'TRANSITIONING' : 'OPEN';

          if (newStatus === 'DANGER' && !activeAlerts.includes(crossing.id)) {
            setActiveAlerts((prevAlerts) => [...prevAlerts, crossing.id]);
          } else if (newStatus === 'SAFE') {
            setActiveAlerts((prevAlerts) => prevAlerts.filter((id) => id !== crossing.id));
          }

          // Generate simulated sensor data for history
          if (Math.random() > 0.7) {
            const newData: SensorData = {
              crossingId: crossing.id,
              vibrationLevel: Math.random() * 100,
              noiseLevel: Math.random() * 80 + 20,
              distanceToTrain: newStatus === 'DANGER' ? Math.random() * 500 : Math.random() * 5000 + 500,
              trainSpeed: newStatus === 'DANGER' ? Math.random() * 40 + 40 : 0,
              timestamp: new Date().toISOString(),
            };
            setHistory((h) => [newData, ...h].slice(0, 50));
          }

          return {
            ...crossing,
            status: newStatus,
            gateStatus: newGateStatus,
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [activeAlerts]);

  return { crossings, activeAlerts, history };
}
