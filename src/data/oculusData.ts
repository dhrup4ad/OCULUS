import type {
  ArchitectureStep,
  BeltComponentSpec,
  RoadmapMilestone,
  TechnologyCardSpec,
} from '../types/oculus';

export interface CapabilityPillar {
  number: string;
  id: 'sensing' | 'vision' | 'haptics';
  title: string;
  description: string;
  componentRef: string;
  technicalNote: string;
  statusTag: string;
}

export const INTRO_CAPABILITIES: CapabilityPillar[] = [
  {
    number: '01',
    id: 'sensing',
    title: 'Environmental Sensing',
    description: 'Multiple ToF sensors measure distances around the wearer.',
    componentRef: '6 × VL53L5CX + TCA9548A',
    technicalNote:
      'Six multizone Time-of-Flight modules sample surrounding depth grids through an I²C multiplexer, mapping distance zones around the waist plane.',
    statusTag: 'PROTOTYPE SUBSYSTEM',
  },
  {
    number: '02',
    id: 'vision',
    title: 'AI-Powered Recognition',
    description: 'Computer vision identifies objects through a camera feed.',
    componentRef: 'Laptop Camera + YOLOv11 + OpenCV',
    technicalNote:
      'A camera feeding directly into a host laptop runs YOLOv11 object inference and OpenCV spatial alignment to distinguish walls, people, furniture, and dynamic hazards.',
    statusTag: 'HOST AI PIPELINE',
  },
  {
    number: '03',
    id: 'haptics',
    title: 'Directional Haptic Feedback',
    description: 'Six vibration motors communicate approximate obstacle direction through touch.',
    componentRef: 'Pico 2 W + 6 × Coin Actuators',
    technicalNote:
      'Distinct pulse rhythms encode obstacle category while intensity scales with proximity, directing tactile cues to the matching waist-belt sector.',
    statusTag: 'PROPOSED TACTILE OUTPUT',
  },
];

export const ARCHITECTURE_STEPS: ArchitectureStep[] = [
  {
    step: 1,
    stage: 'WEARABLE_SENSING',
    title: 'Multizone Distance Capture',
    component: '6 × VL53L5CX ToF Sensors',
    detail: 'Six VL53L5CX multizone ToF sensors measure surrounding distances.',
    signalLabel: '8×8 DEPTH MATRICES',
  },
  {
    step: 2,
    stage: 'WEARABLE_SENSING',
    title: 'I²C Bus Multiplexing',
    component: 'TCA9548A Multiplexer',
    detail: 'A TCA9548A multiplexer connects the sensors.',
    signalLabel: 'I²C CH0–CH5 POLLING',
  },
  {
    step: 3,
    stage: 'WEARABLE_SENSING',
    title: 'On-Belt Data Aggregation',
    component: 'Raspberry Pi Pico 2 W',
    detail: 'Raspberry Pi Pico 2 W collects sensor data.',
    signalLabel: 'WEARABLE TELEMETRY PACKET',
  },
  {
    step: 4,
    stage: 'WIRELESS_UP',
    title: 'Wireless Sensor Uplink',
    component: 'Pico 2 W Wireless Link',
    detail: 'Data is transmitted wirelessly to the laptop.',
    signalLabel: 'WIRELESS UPLINK STREAM',
  },
  {
    step: 5,
    stage: 'LAPTOP_AI_FUSION',
    title: 'Direct Visual Capture',
    component: 'Camera → Laptop Direct Input',
    detail: 'A camera connected directly to the laptop provides visual input.',
    signalLabel: 'DIRECT CAMERA FEED',
  },
  {
    step: 6,
    stage: 'LAPTOP_AI_FUSION',
    title: 'Visual Object Detection',
    component: 'YOLOv11 + OpenCV',
    detail: 'The laptop runs YOLOv11 and OpenCV.',
    signalLabel: 'OBJECT BOUNDING & CLASS',
  },
  {
    step: 7,
    stage: 'LAPTOP_AI_FUSION',
    title: 'Sensor-Vision Fusion',
    component: 'Spatial Alignment Layer',
    detail: 'Visual detections are combined with distance measurements.',
    signalLabel: 'FUSED OBSTACLE VECTOR',
  },
  {
    step: 8,
    stage: 'LAPTOP_AI_FUSION',
    title: 'Haptic Response Computation',
    component: 'Decision & Intensity Engine',
    detail: 'The processing system determines the appropriate directional haptic response.',
    signalLabel: 'PATTERN + DUTY CYCLE',
  },
  {
    step: 9,
    stage: 'WIRELESS_DOWN',
    title: 'Wireless Command Downlink',
    component: 'Laptop → Pico 2 W Link',
    detail: 'Commands are transmitted wirelessly to the Pico.',
    signalLabel: 'HAPTIC COMMAND PACKET',
  },
  {
    step: 10,
    stage: 'HAPTIC_OUTPUT',
    title: 'Directional Motor Actuation',
    component: '6 × Vibration Motors',
    detail: 'The Pico controls six individual vibration motors.',
    signalLabel: '6-CHANNEL PWM HAPTICS',
  },
];

export const TECHNOLOGY_CARDS: TechnologyCardSpec[] = [
  {
    id: 'vl53l5cx',
    tag: 'DEPTH SENSING · ×6 ARRAY',
    title: 'VL53L5CX ToF Sensors',
    subtitle: '8×8 Multizone Time-of-Flight Ranging',
    description: 'Multizone distance sensing providing an 8×8 depth measurement grid.',
    specs: [
      '64 depth zones per sensor (8×8 array)',
      '6 modules positioned around the waist belt',
      'Interfaced via TCA9548A I²C multiplexer',
      'Configurable spatial thresholds up to ~4 m class',
    ],
    roleInPipeline: 'Supplies directional distance measurements around the wearer belt.',
    statusNote: 'Proposed & bench-prototyped sensor subsystem',
  },
  {
    id: 'pico-2-w',
    tag: 'EMBEDDED MCU · WIRELESS',
    title: 'Raspberry Pi Pico 2 W',
    subtitle: 'Wearable Controller & Motor Driver Node',
    description:
      'Wearable microcontroller responsible for sensor communication and motor control.',
    specs: [
      'Polls all 6 ToF sensors via TCA9548A I²C bus',
      'Integrated wireless radio for laptop telemetry',
      'Receives target motor, pattern & intensity commands',
      'Drives 6 independent PWM haptic output channels',
    ],
    roleInPipeline: 'Acts as the wearable hardware bridge between sensors, actuators, and host AI.',
    statusNote: 'Core wearable controller unit',
  },
  {
    id: 'yolov11',
    tag: 'COMPUTER VISION · AI MODEL',
    title: 'YOLOv11',
    subtitle: 'Real-Time Visual Obstacle Classification',
    description: 'Computer vision model used for visual object detection.',
    specs: [
      'Classifies obstacles (walls, people, furniture, moving objects)',
      'Paired with OpenCV frame preprocessing pipeline',
      'Executes on host laptop processing unit',
      'Feeds semantic class labels into haptic pattern mapper',
    ],
    roleInPipeline: 'Identifies what an obstacle is so tactile pulse rhythms reflect object type.',
    statusNote: 'Laptop-hosted inference pipeline',
  },
  {
    id: 'camera-system',
    tag: 'OPTICAL INPUT · HOST LINK',
    title: 'Camera System',
    subtitle: 'Direct Laptop Visual Stream',
    description: 'Provides visual input directly to the laptop.',
    specs: [
      'Connected directly to the laptop (separate from Pico)',
      'Delivers live frames to OpenCV capture pipeline',
      'Eliminates high-bandwidth video over microcontroller radio',
      'Supports forward-corridor visual semantic awareness',
    ],
    roleInPipeline: 'Streams raw visual frames directly into the laptop computer vision stage.',
    statusNote: 'Direct-to-host experimental input',
  },
  {
    id: 'haptic-system',
    tag: 'TACTILE INTERFACE · ×6 NODES',
    title: 'Haptic Feedback System',
    subtitle: 'Directional Six-Motor Waist Array',
    description: 'Six strategically positioned vibration motors provide directional alerts.',
    specs: [
      '6 coin vibration motors at 60° radial intervals',
      'Distinct pulse patterns encode obstacle class',
      'Provisional 5-step intensity scaling (0%–100%)',
      'Hands-free, ears-free non-intrusive tactile cues',
    ],
    roleInPipeline: 'Translates computed spatial awareness into intuitive touch signals.',
    statusNote: 'Wearable tactile output subsystem',
  },
  {
    id: 'processing-system',
    tag: 'SENSOR FUSION · HOST ENGINE',
    title: 'Processing System',
    subtitle: 'Laptop Fusion & Haptic Decision Engine',
    description:
      'Laptop-based processing combines sensor measurements and visual information to generate feedback commands.',
    specs: [
      'Merges wireless Pico ToF distance frames with direct camera AI',
      'Resolves obstacle direction, distance tier, and pulse pattern',
      'Transmits low-latency haptic actuation commands back to Pico',
      'Current prototype uses laptop compute prior to future miniaturization',
    ],
    roleInPipeline: 'Central decision intelligence coordinating perception and directional alerts.',
    statusNote: 'Laptop-based prototype compute architecture',
  },
];

export const BELT_COMPONENTS: BeltComponentSpec[] = [
  {
    id: 'sensors',
    code: 'CMP-01',
    name: 'Sensor Modules (6 × VL53L5CX)',
    category: 'Optical Ranging',
    summary: 'Six flush-mounted multizone ToF pods arranged around the outer belt perimeter.',
    detail:
      'Each recessed optical bezel protects a VL53L5CX 8×8 depth sensor oriented along one of six radial sectors (Front, Front-right, Rear-right, Rear, Rear-left, Front-left).',
    positionLabel: 'Outer Perimeter · 60° Radial Array',
    viewFocus: 'front',
  },
  {
    id: 'motors',
    code: 'CMP-02',
    name: 'Vibration Motor Positions (6 × Coin Actuators)',
    category: 'Tactile Output',
    summary: 'Six inner-facing coin vibration motors aligned with the six directional sectors.',
    detail:
      'Seated inside soft elastomeric pockets against the inner lining so directional pulses feel crisp against the waist without rattling the outer shell.',
    positionLabel: 'Inner Lining · Aligned to 6 Sectors',
    viewFocus: 'exploded',
  },
  {
    id: 'enclosure',
    code: 'CMP-03',
    name: 'Electronic Enclosure',
    category: 'Core Compute & Multiplexing',
    summary: 'Low-profile matte enclosure housing the Raspberry Pi Pico 2 W and TCA9548A I²C mux.',
    detail:
      'Positioned at the rear lumbar bridge for balanced weight distribution, containing the microcontroller, I²C multiplexer, power regulation, and wireless antenna clearance.',
    positionLabel: 'Rear Lumbar Housing',
    viewFocus: 'rear',
  },
  {
    id: 'fastening',
    code: 'CMP-04',
    name: 'Adjustable Fastening',
    category: 'Ergonomics & Fit',
    summary: 'Quick-align anodized buckle and micro-adjustable waist strap.',
    detail:
      'Designed for blind-accessible one-handed alignment with tactile guide detents and symmetric length adjustment across waist sizes.',
    positionLabel: 'Front Clasp Assembly',
    viewFocus: 'front',
  },
  {
    id: 'padding',
    code: 'CMP-05',
    name: 'Padded Inner Surface',
    category: 'Wearable Comfort',
    summary: 'Breathable micro-perforated foam layer for prolonged everyday wear.',
    detail:
      'Contours comfortably to the torso while isolating motor vibration locally so adjacent belt sectors remain distinct to touch.',
    positionLabel: 'Inner Torso Contact Layer',
    viewFocus: 'side',
  },
  {
    id: 'cabling',
    code: 'CMP-06',
    name: 'Internal Cable Management',
    category: 'Signal & Power Routing',
    summary: 'Concealed flex-channel routing I²C bus lines and motor PWM leads.',
    detail:
      'Shielded flat ribbon and strain-relieved wire channels run inside the dual-layer webbing between the rear enclosure and all six sensor/motor pods.',
    positionLabel: 'Mid-Layer Structural Channel',
    viewFocus: 'exploded',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'recognition',
    code: 'GOAL 01',
    title: 'Improved obstacle recognition',
    domain: 'Computer Vision & AI',
    objective:
      'Expand classification accuracy across overhanging edges, transparent surfaces, stairs, curbs, and low-contrast obstacles.',
    currentBaseline: 'Prototype YOLOv11 + OpenCV inference on four simulated/core classes.',
    targetOutcome: 'Broader assistive object taxonomy with lower false-positive alerts in cluttered spaces.',
  },
  {
    id: 'outdoor',
    code: 'GOAL 02',
    title: 'Better outdoor sensing performance',
    domain: 'Optical & Environmental Robustness',
    objective:
      'Improve Time-of-Flight reliability under bright ambient sunlight, reflective pavements, and variable weather conditions.',
    currentBaseline: 'Indoor-favorable VL53L5CX ranging subject to strong IR sunlight interference.',
    targetOutcome: 'Adaptive filtering and optical baffling for dependable mixed indoor/outdoor cues.',
  },
  {
    id: 'fusion',
    code: 'GOAL 03',
    title: 'More reliable sensor fusion',
    domain: 'Spatial Calibration',
    objective:
      'Tighten temporal synchronization and geometric alignment between multizone ToF depth maps and visual detections.',
    currentBaseline: 'Conceptual dual-stream fusion running asynchronously across wireless + wired paths.',
    targetOutcome: 'Deterministic frame timestamping and calibrated sector-to-pixel association.',
  },
  {
    id: 'onboard',
    code: 'GOAL 04',
    title: 'Independent onboard processing',
    domain: 'Edge Compute Architecture',
    objective:
      'Transition AI vision and fusion computation off the tethered laptop onto a compact wearable edge processor.',
    currentBaseline: 'Laptop handles YOLOv11, OpenCV, and decision logic with wireless link to Pico 2 W.',
    targetOutcome: 'Self-contained wearable compute module eliminating the need to carry a laptop.',
  },
  {
    id: 'battery',
    code: 'GOAL 05',
    title: 'Improved battery efficiency',
    domain: 'Power Engineering',
    objective:
      'Optimize sensor duty cycling, wireless sleep intervals, and motor drive efficiency for extended daily runtime.',
    currentBaseline: 'Bench prototype power profile focused on functional verification.',
    targetOutcome: 'Dynamic power-scaling architecture with safe thermal and battery management.',
  },
  {
    id: 'compact',
    code: 'GOAL 06',
    title: 'Compact hardware integration',
    domain: 'Industrial & PCB Design',
    objective:
      'Consolidate discrete development boards, multiplexer breakouts, and wiring into custom rigid-flex PCBs.',
    currentBaseline: 'Modular prototype electronics enclosure and wired harness.',
    targetOutcome: 'Slim, lightweight, weather-sealed wearable form factor with minimal bulk.',
  },
  {
    id: 'testing',
    code: 'GOAL 07',
    title: 'Extensive real-world testing and refinement',
    domain: 'Human-Centred Validation',
    objective:
      'Conduct structured usability studies, blindfolded/accessibility co-design evaluations, and real-environment field trials.',
    currentBaseline: 'Lab bench validation and interactive haptic pattern simulation.',
    targetOutcome: 'Empirical validation of coverage ergonomics, response latency, and tactile clarity.',
  },
];
