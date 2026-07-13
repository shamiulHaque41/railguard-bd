/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TrainCrossing {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'SAFE' | 'WARNING' | 'DANGER';
  gateStatus: 'OPEN' | 'CLOSED' | 'TRANSITIONING';
  lastTrainPass?: string;
  nextTrainExpected?: string;
  incidentCount: number;
  sensorHealth: number; // 0-100
}

export interface SensorData {
  crossingId: string;
  vibrationLevel: number;
  noiseLevel: number;
  distanceToTrain: number; // meters
  trainSpeed: number; // km/h
  timestamp: string;
}

export const BANGLADESH_CENTER = { lat: 23.8103, lng: 90.4125 };

export const MOCK_CROSSINGS: TrainCrossing[] = [
  {
    id: 'TX-001',
    name: 'Malibagh Level Crossing',
    location: { lat: 23.7489, lng: 90.4172 },
    status: 'SAFE',
    gateStatus: 'OPEN',
    incidentCount: 2,
    sensorHealth: 98,
  },
  {
    id: 'TX-002',
    name: 'Kuril Biswa Road Crossing',
    location: { lat: 23.8188, lng: 90.4138 },
    status: 'SAFE',
    gateStatus: 'OPEN',
    incidentCount: 5,
    sensorHealth: 95,
  },
  {
    id: 'TX-003',
    name: 'Tejgaon Crossing',
    location: { lat: 23.7600, lng: 90.3950 },
    status: 'WARNING',
    gateStatus: 'TRANSITIONING',
    incidentCount: 1,
    sensorHealth: 88,
  },
];
