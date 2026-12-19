import type {
  AlertLevel,
  BeltDirection,
  DirectionSpec,
  HapticDecisionResult,
  ObstacleCategory,
  ObstacleSpec,
  PerceptionInputAdapter,
  SimulatorScenario,
  TelemetryInputFrame,
} from '../types/oculus';

export const DIRECTION_SPECS: Record<BeltDirection, DirectionSpec> = {
  front: {
    id: 'front',
    label: 'Front',
    shortLabel: 'F',
    angleDeg: 0,
    motorCode: 'M1_FRONT',
    sensorCode: 'TOF_01',
    muxChannel: 'CH0',
    fovLabel: '0° Center Axis',
    role: 'Primary forward approach monitoring along the wearer heading; fuses directly with the camera forward corridor.',
  },
  'front-right': {
    id: 'front-right',
    label: 'Front-right',
    shortLabel: 'FR',
    angleDeg: 60,
    motorCode: 'M2_FRONT_RIGHT',
    sensorCode: 'TOF_02',
    muxChannel: 'CH1',
    fovLabel: '+60° Azimuth Sector',
    role: 'Covers forward-right doorway frames, passing pedestrians, and protruding furniture edges.',
  },
  'rear-right': {
    id: 'rear-right',
    label: 'Rear-right',
    shortLabel: 'RR',
    angleDeg: 120,
    motorCode: 'M3_REAR_RIGHT',
    sensorCode: 'TOF_03',
    muxChannel: 'CH2',
    fovLabel: '+120° Lateral-Rear Sector',
    role: 'Monitors right-rear overtaking movement and lateral obstacles outside cane sweep reach.',
  },
  rear: {
    id: 'rear',
    label: 'Rear',
    shortLabel: 'R',
    angleDeg: 180,
    motorCode: 'M4_REAR',
    sensorCode: 'TOF_04',
    muxChannel: 'CH3',
    fovLabel: '180° Rear Axis',
    role: 'Provides rear proximity cues for backing away from obstacles or detecting approaches from behind.',
  },
  'rear-left': {
    id: 'rear-left',
    label: 'Rear-left',
    shortLabel: 'RL',
    angleDeg: 240,
    motorCode: 'M5_REAR_LEFT',
    sensorCode: 'TOF_05',
    muxChannel: 'CH4',
    fovLabel: '240° Lateral-Rear Sector',
    role: 'Monitors left-rear clearance in crowded corridors and dynamic indoor environments.',
  },
  'front-left': {
    id: 'front-left',
    label: 'Front-left',
    shortLabel: 'FL',
    angleDeg: 300,
    motorCode: 'M6_FRONT_LEFT',
    sensorCode: 'TOF_06',
    muxChannel: 'CH5',
    fovLabel: '300° Azimuth Sector',
    role: 'Detects left-forward approaches, obstacles along walls, and angular clearance during turns.',
  },
};

export const DIRECTION_ORDER: BeltDirection[] = [
  'front',
  'front-right',
  'rear-right',
  'rear',
  'rear-left',
  'front-left',
];

export const OBSTACLE_SPECS: Record<ObstacleCategory, ObstacleSpec> = {
  wall: {
    id: 'wall',
    label: 'Wall',
    yoloClassLabel: 'Structural Surface / Wall (Simulated)',
    patternId: 'SINGLE_LONG_PULSE',
    patternLabel: 'One long pulse',
    patternSummary: 'Sustained continuous actuation indicating a broad, fixed boundary.',
    rationale:
      'A continuous single pulse reflects the steady geometry of a wall or fixed barrier without jarring multi-beat interruptions.',
    pulseCycleMs: 1400,
    pulseTimeline: [
      { active: true, durationMs: 950 },
      { active: false, durationMs: 450 },
    ],
  },
  human: {
    id: 'human',
    label: 'Human',
    yoloClassLabel: 'Person / Pedestrian (Simulated)',
    patternId: 'DOUBLE_SHORT_PULSE',
    patternLabel: 'Two short pulses',
    patternSummary: 'Distinctive double-tap rhythm signifying nearby human presence.',
    rationale:
      'A recognizable two-beat haptic cue helps distinguish people from static architecture so the wearer can anticipate movement.',
    pulseCycleMs: 1200,
    pulseTimeline: [
      { active: true, durationMs: 180 },
      { active: false, durationMs: 140 },
      { active: true, durationMs: 180 },
      { active: false, durationMs: 700 },
    ],
  },
  furniture: {
    id: 'furniture',
    label: 'Furniture',
    yoloClassLabel: 'Static Furniture / Chair-Table (Simulated)',
    patternId: 'TRIPLE_SHORT_PULSE',
    patternLabel: 'Three short pulses',
    patternSummary: 'Cadenced triple-tap pattern denoting stationary indoor obstacles.',
    rationale:
      'Three crisp pulses communicate waist-height indoor hazards such as tables, desks, or chairs that sit beyond low cane sweeps.',
    pulseCycleMs: 1300,
    pulseTimeline: [
      { active: true, durationMs: 140 },
      { active: false, durationMs: 110 },
      { active: true, durationMs: 140 },
      { active: false, durationMs: 110 },
      { active: true, durationMs: 140 },
      { active: false, durationMs: 660 },
    ],
  },
  fast_moving: {
    id: 'fast_moving',
    label: 'Fast-moving obstacle',
    yoloClassLabel: 'Dynamic Approach Vector (Simulated)',
    patternId: 'RAPID_REPEATED_PULSES',
    patternLabel: 'Rapid repeated pulses',
    patternSummary: 'High-tempo repeated burst signaling rapid relative closure.',
    rationale:
      'High-frequency bursts convey immediate urgency when range deltas tighten rapidly, distinguishing dynamic motion from stationary objects.',
    pulseCycleMs: 960,
    pulseTimeline: [
      { active: true, durationMs: 95 },
      { active: false, durationMs: 65 },
      { active: true, durationMs: 95 },
      { active: false, durationMs: 65 },
      { active: true, durationMs: 95 },
      { active: false, durationMs: 65 },
      { active: true, durationMs: 95 },
      { active: false, durationMs: 65 },
      { active: true, durationMs: 95 },
      { active: false, durationMs: 225 },
    ],
  },
};

export const OBSTACLE_ORDER: ObstacleCategory[] = [
  'wall',
  'human',
  'furniture',
  'fast_moving',
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'scenario-01',
    code: 'SCENARIO 01',
    title: 'Human approaching from the left',
    subtitle: 'Pedestrian crossing at 0.8 m along the front-left sector',
    category: 'human',
    distanceMeters: 0.8,
    direction: 'front-left',
  },
  {
    id: 'scenario-02',
    code: 'SCENARIO 02',
    title: 'Wall directly ahead',
    subtitle: 'Structural boundary detected 0.5 m directly in front',
    category: 'wall',
    distanceMeters: 0.5,
    direction: 'front',
  },
  {
    id: 'scenario-03',
    code: 'SCENARIO 03',
    title: 'Furniture on the right',
    subtitle: 'Waist-height table edge positioned 1.4 m to the front-right',
    category: 'furniture',
    distanceMeters: 1.4,
    direction: 'front-right',
  },
  {
    id: 'scenario-04',
    code: 'SCENARIO 04',
    title: 'Fast-moving obstacle approaching from the front',
    subtitle: 'Rapid closure detected 0.4 m along the forward corridor',
    category: 'fast_moving',
    distanceMeters: 0.4,
    direction: 'front',
  },
];

export const DISTANCE_INTENSITY_BANDS = [
  { range: '0.2–0.5 m', intensity: 100, label: '100%', alert: 'CRITICAL' as AlertLevel },
  { range: '0.6–1.0 m', intensity: 75, label: '75%', alert: 'HIGH' as AlertLevel },
  { range: '1.1–2.0 m', intensity: 50, label: '50%', alert: 'MODERATE' as AlertLevel },
  { range: '2.1–3.0 m', intensity: 25, label: '25%', alert: 'LOW' as AlertLevel },
  { range: 'Beyond 3.0 m', intensity: 0, label: 'No vibration', alert: 'STANDBY' as AlertLevel },
];

export function resolveDistanceIntensity(distanceMeters: number): {
  intensityPercent: number;
  intensityLabel: string;
  alertLevel: AlertLevel;
} {
  // Normalize to 0.1m resolution so slider values align cleanly with the provisional bands
  const d = Math.round(distanceMeters * 10) / 10;

  if (d <= 0.5) {
    return { intensityPercent: 100, intensityLabel: '100%', alertLevel: 'CRITICAL' };
  }
  if (d <= 1.0) {
    return { intensityPercent: 75, intensityLabel: '75%', alertLevel: 'HIGH' };
  }
  if (d <= 2.0) {
    return { intensityPercent: 50, intensityLabel: '50%', alertLevel: 'MODERATE' };
  }
  if (d <= 3.0) {
    return { intensityPercent: 25, intensityLabel: '25%', alertLevel: 'LOW' };
  }
  return { intensityPercent: 0, intensityLabel: 'No vibration', alertLevel: 'STANDBY' };
}

export class SimulationInputAdapter implements PerceptionInputAdapter {
  readonly mode = 'SIMULATION' as const;
  readonly isConnectedToHardware = false;
  private category: ObstacleCategory;
  private distanceMeters: number;
  private direction: BeltDirection;

  constructor(
    category: ObstacleCategory = 'human',
    distanceMeters = 0.8,
    direction: BeltDirection = 'front-left'
  ) {
    this.category = category;
    this.distanceMeters = distanceMeters;
    this.direction = direction;
  }

  readFrame(): TelemetryInputFrame {
    return {
      source: 'SIMULATION',
      category: this.category,
      distanceMeters: Math.max(0.2, Math.min(4.0, Math.round(this.distanceMeters * 10) / 10)),
      direction: this.direction,
      timestampIso: new Date().toISOString(),
    };
  }
}

export function evaluateHapticDecision(input: TelemetryInputFrame): HapticDecisionResult {
  const obstacle = OBSTACLE_SPECS[input.category];
  const dir = DIRECTION_SPECS[input.direction];
  const intensity = resolveDistanceIntensity(input.distanceMeters);
  const roundedDist = Math.round(input.distanceMeters * 10) / 10;

  const isStandby = intensity.intensityPercent === 0;

  return {
    input: {
      ...input,
      distanceMeters: roundedDist,
    },
    classification: obstacle.label,
    yoloSimulatedLabel: obstacle.yoloClassLabel,
    classificationStatus: isStandby
      ? 'SIMULATED TRACK — OUT OF HAPTIC THRESHOLD (> 3.0 M)'
      : 'SIMULATED DETECTION ACTIVE — HAPTIC RESPONSE MAPPED',
    distanceFormatted: `${roundedDist.toFixed(1)} m`,
    activeMotorLabel: dir.label,
    activeMotorCode: dir.motorCode,
    activeSensorCode: dir.sensorCode,
    patternId: obstacle.patternId,
    patternLabel: isStandby ? `${obstacle.patternLabel} (Standby)` : obstacle.patternLabel,
    patternRationale: isStandby
      ? 'Obstacle sits beyond the 3.0 m actuation threshold; vibration remains off to prevent sensory fatigue while simulated tracking continues.'
      : obstacle.rationale,
    intensityPercent: intensity.intensityPercent,
    intensityLabel: intensity.intensityLabel,
    alertLevel: intensity.alertLevel,
    pulseTimeline: obstacle.pulseTimeline,
    pulseCycleMs: obstacle.pulseCycleMs,
    commandPacket: {
      protocol: 'BLE/WIFI_UDP_PROPOSED',
      mode: 'SIMULATED_NO_HARDWARE',
      targetMotor: dir.motorCode,
      muxChannel: dir.muxChannel,
      pattern: obstacle.patternId,
      dutyCycle: intensity.intensityPercent / 100,
      distanceMeters: roundedDist,
    },
  };
}

/**
 * Generates a deterministic simulated 8x8 VL53L5CX multizone depth grid (in meters)
 * reflecting the chosen obstacle type and distance for diagnostic visualization.
 */
export function generateSimulatedTofMatrix(
  category: ObstacleCategory,
  distanceMeters: number
): number[][] {
  const grid: number[][] = [];
  const baseDist = Math.round(distanceMeters * 10) / 10;

  for (let row = 0; row < 8; row++) {
    const rowValues: number[] = [];
    for (let col = 0; col < 8; col++) {
      let cell = 4.0;
      if (category === 'wall') {
        // Broad planar return across the full field
        const slightAngleOffset = (col - 3.5) * 0.03;
        cell = baseDist + Math.abs(slightAngleOffset);
      } else if (category === 'human') {
        // Vertical torso silhouette concentrated in center columns
        const inTorso = col >= 2 && col <= 5 && row >= 1 && row <= 7;
        const inHead = col >= 3 && col <= 4 && row === 0;
        if (inTorso || inHead) {
          cell = baseDist + (Math.abs(col - 3.5) < 1 ? 0 : 0.08);
        } else {
          cell = Math.min(4.0, baseDist + 1.6);
        }
      } else if (category === 'furniture') {
        // Lower-to-mid horizontal geometry (rows 3..7)
        if (row >= 3 && col >= 1 && col <= 6) {
          cell = baseDist + (row === 3 ? 0.02 : 0.1);
        } else {
          cell = Math.min(4.0, baseDist + 1.8);
        }
      } else {
        // Fast-moving obstacle: tight high-contrast central cluster with motion trail
        const distFromCenter = Math.hypot(col - 3.5, row - 3.5);
        if (distFromCenter <= 2.3) {
          cell = Math.max(0.2, baseDist - (2.3 - distFromCenter) * 0.04);
        } else {
          cell = Math.min(4.0, baseDist + 1.9);
        }
      }

      rowValues.push(Number(Math.max(0.2, Math.min(4.0, cell)).toFixed(2)));
    }
    grid.push(rowValues);
  }
  return grid;
}
