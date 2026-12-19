export type ObstacleCategory = 'wall' | 'human' | 'furniture' | 'fast_moving';

export type BeltDirection =
  | 'front'
  | 'front-right'
  | 'rear-right'
  | 'rear'
  | 'rear-left'
  | 'front-left';

export type AlertLevel =
  | 'CRITICAL'
  | 'HIGH'
  | 'MODERATE'
  | 'LOW'
  | 'STANDBY';

export type VibrationPatternId =
  | 'SINGLE_LONG_PULSE'
  | 'DOUBLE_SHORT_PULSE'
  | 'TRIPLE_SHORT_PULSE'
  | 'RAPID_REPEATED_PULSES';

export interface PulseSegment {
  active: boolean;
  durationMs: number;
}

export interface DirectionSpec {
  id: BeltDirection;
  label: string;
  shortLabel: string;
  angleDeg: number;
  motorCode: string;
  sensorCode: string;
  muxChannel: string;
  fovLabel: string;
  role: string;
}

export interface ObstacleSpec {
  id: ObstacleCategory;
  label: string;
  yoloClassLabel: string;
  patternId: VibrationPatternId;
  patternLabel: string;
  patternSummary: string;
  rationale: string;
  pulseCycleMs: number;
  pulseTimeline: PulseSegment[];
}

export interface TelemetryInputFrame {
  source: 'SIMULATION' | 'HARDWARE_BRIDGE';
  category: ObstacleCategory;
  distanceMeters: number;
  direction: BeltDirection;
  timestampIso: string;
}

export interface HapticDecisionResult {
  input: TelemetryInputFrame;
  classification: string;
  yoloSimulatedLabel: string;
  classificationStatus: string;
  distanceFormatted: string;
  activeMotorLabel: string;
  activeMotorCode: string;
  activeSensorCode: string;
  patternId: VibrationPatternId;
  patternLabel: string;
  patternRationale: string;
  intensityPercent: number;
  intensityLabel: string;
  alertLevel: AlertLevel;
  pulseTimeline: PulseSegment[];
  pulseCycleMs: number;
  commandPacket: {
    protocol: 'BLE/WIFI_UDP_PROPOSED';
    mode: 'SIMULATED_NO_HARDWARE';
    targetMotor: string;
    muxChannel: string;
    pattern: VibrationPatternId;
    dutyCycle: number;
    distanceMeters: number;
  };
}

/**
 * Hardware integration boundary for future live Pico 2 W + YOLOv11 telemetry.
 * Today only the SimulationInputAdapter is active; live hardware adapters can
 * implement this interface without modifying the HapticDecisionEngine or UI.
 */
export interface PerceptionInputAdapter {
  readonly mode: 'SIMULATION' | 'HARDWARE';
  readonly isConnectedToHardware: boolean;
  readFrame(): TelemetryInputFrame;
}

export interface SimulatorScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: ObstacleCategory;
  distanceMeters: number;
  direction: BeltDirection;
}

export interface ArchitectureStep {
  step: number;
  stage: 'WEARABLE_SENSING' | 'WIRELESS_UP' | 'LAPTOP_AI_FUSION' | 'WIRELESS_DOWN' | 'HAPTIC_OUTPUT';
  title: string;
  component: string;
  detail: string;
  signalLabel: string;
}

export interface TechnologyCardSpec {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  roleInPipeline: string;
  statusNote: string;
}

export type BeltViewMode = 'front' | 'rear' | 'side' | 'exploded';

export interface BeltComponentSpec {
  id: string;
  code: string;
  name: string;
  category: string;
  summary: string;
  detail: string;
  positionLabel: string;
  viewFocus: BeltViewMode;
}

export interface RoadmapMilestone {
  id: string;
  code: string;
  title: string;
  domain: string;
  objective: string;
  currentBaseline: string;
  targetOutcome: string;
}
