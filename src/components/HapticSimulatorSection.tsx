import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Armchair,
  BrickWall,
  Code2,
  Compass,
  Play,
  RotateCcw,
  Sliders,
  User,
  Vibrate,
  Zap,
} from 'lucide-react';
import {
  DIRECTION_ORDER,
  DIRECTION_SPECS,
  DISTANCE_INTENSITY_BANDS,
  OBSTACLE_ORDER,
  OBSTACLE_SPECS,
  SIMULATOR_SCENARIOS,
  SimulationInputAdapter,
  evaluateHapticDecision,
  generateSimulatedTofMatrix,
} from '../engine/hapticEngine';
import type { BeltDirection, ObstacleCategory, PulseSegment } from '../types/oculus';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

const OBSTACLE_ICONS: Record<ObstacleCategory, typeof BrickWall> = {
  wall: BrickWall,
  human: User,
  furniture: Armchair,
  fast_moving: Zap,
};

function computePulseActiveAtTime(timeline: PulseSegment[], elapsedMs: number): boolean {
  const total = timeline.reduce((acc, seg) => acc + seg.durationMs, 0);
  if (total <= 0) return false;
  let cursor = elapsedMs % total;
  for (const seg of timeline) {
    if (cursor < seg.durationMs) return seg.active;
    cursor -= seg.durationMs;
  }
  return false;
}

export function HapticSimulatorSection() {
  const [category, setCategory] = useState<ObstacleCategory>('human');
  const [distance, setDistance] = useState<number>(0.8);
  const [direction, setDirection] = useState<BeltDirection>('front-left');
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>('scenario-01');
  const [showPacketJson, setShowPacketJson] = useState<boolean>(false);
  const [tactileFeedbackMsg, setTactileFeedbackMsg] = useState<string | null>(null);
  const [clockMs, setClockMs] = useState<number>(0);

  // Modular simulation adapter evaluation
  const decision = useMemo(() => {
    const adapter = new SimulationInputAdapter(category, distance, direction);
    return evaluateHapticDecision(adapter.readFrame());
  }, [category, distance, direction]);

  const tofMatrix = useMemo(
    () => generateSimulatedTofMatrix(category, distance),
    [category, distance]
  );

  // Real-time pulse clock driving the motor glow and timeline playhead
  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      setClockMs(now - start);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isMotorVibratingNow =
    decision.intensityPercent > 0 &&
    computePulseActiveAtTime(decision.pulseTimeline, clockMs);

  const cycleProgress =
    decision.pulseCycleMs > 0
      ? ((clockMs % decision.pulseCycleMs) / decision.pulseCycleMs) * 100
      : 0;

  const handleSelectScenario = (scenarioId: string) => {
    const found = SIMULATOR_SCENARIOS.find((s) => s.id === scenarioId);
    if (!found) return;
    setCategory(found.category);
    setDistance(found.distanceMeters);
    setDirection(found.direction);
    setActiveScenarioId(found.id);
    setTactileFeedbackMsg(null);
  };

  const handleReset = () => {
    setCategory('human');
    setDistance(0.8);
    setDirection('front-left');
    setActiveScenarioId('scenario-01');
    setTactileFeedbackMsg(null);
  };

  const handleUserModify = () => {
    setActiveScenarioId(null);
    setTactileFeedbackMsg(null);
  };

  const handleTriggerBrowserTactilePreview = () => {
    if (decision.intensityPercent === 0) {
      setTactileFeedbackMsg('Distance > 3.0 m: Standby mode (0% — No vibration output).');
      return;
    }

    // Optional physical vibration on supported mobile browsers
    let vibrated = false;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      const patternMs = decision.pulseTimeline.map((s) => s.durationMs);
      vibrated = navigator.vibrate(patternMs);
    }

    // Optional subtle low-frequency haptic click envelope via Web Audio API
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        let offsetSec = 0.02;
        const gainPeak = (decision.intensityPercent / 100) * 0.14;
        for (const seg of decision.pulseTimeline) {
          const durSec = seg.durationMs / 1000;
          if (seg.active) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 115;
            gain.gain.setValueAtTime(0.0001, ctx.currentTime + offsetSec);
            gain.gain.exponentialRampToValueAtTime(
              Math.max(0.01, gainPeak),
              ctx.currentTime + offsetSec + 0.015
            );
            gain.gain.exponentialRampToValueAtTime(
              0.0001,
              ctx.currentTime + offsetSec + durSec
            );
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + offsetSec);
            osc.stop(ctx.currentTime + offsetSec + durSec + 0.01);
          }
          offsetSec += durSec;
        }
        window.setTimeout(() => {
          void ctx.close();
        }, Math.ceil(offsetSec * 1000) + 250);
      }
    } catch {
      // AudioContext blocked or unsupported; visual pulse timeline stays active
    }

    setTactileFeedbackMsg(
      vibrated
        ? `Triggered ${decision.patternLabel} (${decision.intensityLabel}) on device vibrator + visual waveform.`
        : `Played simulated acoustic-haptic pulse preview (${decision.patternLabel} at ${decision.intensityLabel}).`
    );
  };

  // Compute obstacle blip coordinates inside the 360° simulator radar
  const activeDirSpec = DIRECTION_SPECS[direction];
  const dirRad = ((activeDirSpec.angleDeg - 90) * Math.PI) / 180;
  // Map 0.2m..4.0m to radial pixel distance 66..178 from center (210, 210)
  const blipRadius = 64 + ((distance - 0.2) / 3.8) * 116;
  const blipX = 210 + blipRadius * Math.cos(dirRad);
  const blipY = 210 + blipRadius * Math.sin(dirRad);

  const alertColors = {
    CRITICAL: 'text-[#54DDF0] border-[#54DDF0]/50 bg-[#54DDF0]/15',
    HIGH: 'text-[#54DDF0] border-[#438CFF]/50 bg-[#438CFF]/18',
    MODERATE: 'text-[#438CFF] border-[#438CFF]/35 bg-[#438CFF]/12',
    LOW: 'text-[#929EAF] border-[#929EAF]/30 bg-[#929EAF]/10',
    STANDBY: 'text-[#929EAF] border-[#929EAF]/20 bg-[#07090D]',
  };

  return (
    <section
      id="simulator"
      className="relative border-b border-[#929EAF]/10 bg-[#07090D] py-20 lg:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <SectionHeader
              code="07"
              eyebrow="OCULUS Haptic Response Simulator"
              title="See how OCULUS perceives the world."
              description="Simulate environmental detections and explore how intelligent sensing translates into directional haptic feedback."
            />
          </RevealBlock>

          {/* Mandatory Simulation Honesty Banner */}
          <RevealBlock delayMs={80}>
            <div className="inline-flex items-center gap-3 rounded-xl border border-[#54DDF0]/40 bg-[#121923] px-4 py-3 shadow-[0_0_24px_rgba(84,221,240,0.12)]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#54DDF0]" />
              <div className="font-mono text-[11px] font-semibold tracking-wider text-[#F5F7FA] uppercase">
                SIMULATION MODE — NOT CONNECTED TO LIVE HARDWARE.
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Preset Scenario Bar + Reset */}
        <RevealBlock delayMs={100}>
          <div className="mt-8 rounded-2xl border border-[#929EAF]/16 bg-[#0D1118]/90 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#54DDF0] uppercase">
                <Activity className="h-3.5 w-3.5" />
                <span>Quick Preset Scenarios</span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#929EAF]/25 bg-[#121923] px-3 py-1.5 font-mono text-[11px] text-[#F5F7FA] transition-colors hover:border-[#54DDF0]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#54DDF0]" />
                <span>Reset Simulation</span>
              </button>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {SIMULATOR_SCENARIOS.map((sc) => {
                const selected = activeScenarioId === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`rounded-xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                      selected
                        ? 'border-[#54DDF0] bg-[#162336] shadow-[0_0_24px_rgba(84,221,240,0.16)]'
                        : 'border-[#929EAF]/14 bg-[#07090D]/80 hover:border-[#438CFF]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#54DDF0]">{sc.code}</span>
                      <span className="text-[#929EAF]">{sc.distanceMeters.toFixed(1)} m</span>
                    </div>
                    <div className="mt-1 font-display text-xs font-semibold text-[#F5F7FA]">
                      {sc.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#929EAF]">{sc.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>

        {/* Main 3-Column AI Control Dashboard */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* COLUMN 1 (4 cols): A. Environment Input Panel */}
          <div className="space-y-6 lg:col-span-4">
            <div className="glass-panel relative rounded-3xl p-6">
              <TechnicalCornerTicks color="blue" />
              <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-[#54DDF0]" />
                  <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                    A. Environment Input Panel
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-[#929EAF] uppercase">SIM INPUTS</span>
              </div>

              {/* Object Selection */}
              <div className="mt-5">
                <label className="block font-mono text-[11px] tracking-wider text-[#929EAF] uppercase">
                  1. Obstacle Category (Simulated YOLO Class)
                </label>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {OBSTACLE_ORDER.map((catId) => {
                    const spec = OBSTACLE_SPECS[catId];
                    const Icon = OBSTACLE_ICONS[catId];
                    const selected = category === catId;
                    return (
                      <button
                        key={catId}
                        type="button"
                        onClick={() => {
                          setCategory(catId);
                          handleUserModify();
                        }}
                        aria-pressed={selected}
                        className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                          selected
                            ? 'border-[#54DDF0] bg-[#162438] shadow-[0_0_20px_rgba(84,221,240,0.18)]'
                            : 'border-[#929EAF]/16 bg-[#07090D]/80 hover:border-[#438CFF]/45'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <Icon
                            className={`h-4 w-4 ${
                              selected ? 'text-[#54DDF0]' : 'text-[#929EAF]'
                            }`}
                          />
                          <span
                            className={`h-2 w-2 rounded-full ${
                              selected ? 'bg-[#54DDF0]' : 'bg-[#929EAF]/25'
                            }`}
                          />
                        </div>
                        <span className="mt-2 font-display text-xs font-semibold text-[#F5F7FA]">
                          {spec.label}
                        </span>
                        <span className="mt-0.5 text-[10px] text-[#929EAF]">
                          {spec.patternLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Distance Slider */}
              <div className="mt-6 border-t border-[#929EAF]/12 pt-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sim-distance-slider"
                    className="font-mono text-[11px] tracking-wider text-[#929EAF] uppercase"
                  >
                    2. Distance (Simulated ToF)
                  </label>
                  <span className="rounded-md border border-[#54DDF0]/40 bg-[#07090D] px-2.5 py-0.5 font-mono text-sm font-bold text-[#54DDF0]">
                    {distance.toFixed(1)} m
                  </span>
                </div>

                <div className="mt-3">
                  <input
                    id="sim-distance-slider"
                    type="range"
                    min={0.2}
                    max={4.0}
                    step={0.1}
                    value={distance}
                    onChange={(e) => {
                      setDistance(parseFloat(e.target.value));
                      handleUserModify();
                    }}
                    className="oculus-slider"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] text-[#929EAF]">
                    <span>0.2 m (Min)</span>
                    <span>1.0 m</span>
                    <span>2.0 m</span>
                    <span>3.0 m</span>
                    <span>4.0 m (Max)</span>
                  </div>
                </div>
              </div>

              {/* Direction Configuration */}
              <div className="mt-6 border-t border-[#929EAF]/12 pt-5">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[11px] tracking-wider text-[#929EAF] uppercase">
                    3. Obstacle Direction (6 Sectors)
                  </label>
                  <Compass className="h-3.5 w-3.5 text-[#438CFF]" />
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {DIRECTION_ORDER.map((dirId) => {
                    const spec = DIRECTION_SPECS[dirId];
                    const selected = direction === dirId;
                    return (
                      <button
                        key={dirId}
                        type="button"
                        onClick={() => {
                          setDirection(dirId);
                          handleUserModify();
                        }}
                        aria-pressed={selected}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                          selected
                            ? 'border-[#54DDF0] bg-[#162438] text-[#F5F7FA]'
                            : 'border-[#929EAF]/16 bg-[#07090D]/80 text-[#929EAF] hover:border-[#438CFF]/45 hover:text-[#F5F7FA]'
                        }`}
                      >
                        <span className="font-display text-xs font-semibold">
                          {spec.label}
                        </span>
                        <span className="font-mono text-[10px] text-[#54DDF0]">
                          {spec.angleDeg}°
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* B. Object Classification Panel + Simulated 8x8 ToF Grid */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                  B. Object Classification Panel
                </h3>
                <span className="rounded bg-[#438CFF]/20 px-2 py-0.5 font-mono text-[10px] text-[#54DDF0]">
                  AI DASHBOARD
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-[#07090D]/80 px-3 py-2">
                  <span className="font-mono text-[#929EAF]">Detected object</span>
                  <span className="font-mono font-medium text-[#F5F7FA]">
                    {decision.yoloSimulatedLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#07090D]/80 px-3 py-2">
                  <span className="font-mono text-[#929EAF]">Classified category</span>
                  <span className="font-display font-semibold text-[#54DDF0]">
                    {decision.classification}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#07090D]/80 px-3 py-2">
                  <span className="font-mono text-[#929EAF]">Distance measurement</span>
                  <span className="font-mono font-semibold text-[#F5F7FA]">
                    {decision.distanceFormatted}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#07090D]/80 px-3 py-2">
                  <span className="font-mono text-[#929EAF]">Obstacle direction</span>
                  <span className="font-mono font-semibold text-[#F5F7FA]">
                    {decision.activeMotorLabel} ({activeDirSpec.angleDeg}°)
                  </span>
                </div>
                <div className="rounded-lg border border-[#438CFF]/25 bg-[#07090D]/90 px-3 py-2">
                  <div className="font-mono text-[10px] text-[#929EAF] uppercase">
                    Classification status
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] font-medium text-[#54DDF0]">
                    {decision.classificationStatus}
                  </div>
                </div>
              </div>

              {/* Simulated 8x8 VL53L5CX Matrix Preview */}
              <div className="mt-4 border-t border-[#929EAF]/12 pt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#929EAF] uppercase">
                  <span>Simulated VL53L5CX 8×8 Depth Grid</span>
                  <span className="text-[#54DDF0]">{activeDirSpec.sensorCode}</span>
                </div>
                <div className="grid grid-cols-8 gap-1 rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
                  {tofMatrix.flatMap((row, rIdx) =>
                    row.map((val, cIdx) => {
                      const closeness = Math.max(0.12, 1 - (val - 0.2) / 3.8);
                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          title={`${val.toFixed(2)} m (simulated)`}
                          className="aspect-square rounded-[2px] transition-colors duration-200"
                          style={{
                            backgroundColor:
                              val <= 0.6
                                ? `rgba(84, 221, 240, ${Math.min(1, closeness + 0.15)})`
                                : `rgba(67, 140, 255, ${closeness})`,
                          }}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2 (4 cols): C. 360° Belt Visualisation */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="glass-panel relative flex flex-1 flex-col justify-between rounded-3xl p-6">
              <TechnicalCornerTicks color="cyan" />

              <div>
                <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                  <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                    C. 360° Belt Visualisation
                  </h3>
                  <span className="font-mono text-[10px] text-[#54DDF0] uppercase">
                    CLICK MOTOR TO TARGET
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#929EAF]">
                  Live simulated motor activation &amp; radial obstacle position (0.2–4.0 m scale).
                </p>
              </div>

              {/* Interactive Radar + 6-Motor Belt Diagram */}
              <div className="my-4">
                <svg
                  viewBox="0 0 420 420"
                  className="mx-auto h-auto w-full max-w-[390px]"
                  role="img"
                  aria-label="Interactive 360 degree OCULUS haptic simulator belt visualization showing six motors and simulated obstacle marker"
                >
                  {/* Range Rings */}
                  {[70, 105, 142, 178].map((r, i) => (
                    <circle
                      key={r}
                      cx="210"
                      cy="210"
                      r={r}
                      fill="none"
                      stroke={i === 2 ? '#54DDF0' : '#929EAF'}
                      strokeOpacity={i === 2 ? 0.25 : 0.14}
                      strokeDasharray={i === 2 ? '5 4' : '3 5'}
                    />
                  ))}
                  <text
                    x="210"
                    y="75"
                    textAnchor="middle"
                    fill="#929EAF"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    3.0M HAPTIC LIMIT
                  </text>

                  {/* Azimuth Guide Lines */}
                  {DIRECTION_ORDER.map((dirId) => {
                    const spec = DIRECTION_SPECS[dirId];
                    const rad = ((spec.angleDeg - 90) * Math.PI) / 180;
                    const x2 = 210 + 185 * Math.cos(rad);
                    const y2 = 210 + 185 * Math.sin(rad);
                    const active = direction === dirId;
                    return (
                      <line
                        key={dirId}
                        x1="210"
                        y1="210"
                        x2={x2}
                        y2={y2}
                        stroke={active ? '#54DDF0' : '#929EAF'}
                        strokeOpacity={active ? 0.45 : 0.12}
                        strokeWidth={active ? '1.6' : '1'}
                      />
                    );
                  })}

                  {/* Belt Oval Silhouette */}
                  <ellipse
                    cx="210"
                    cy="210"
                    rx="66"
                    ry="56"
                    fill="#121923"
                    stroke="#2D3748"
                    strokeWidth="12"
                  />
                  <ellipse
                    cx="210"
                    cy="210"
                    rx="66"
                    ry="56"
                    fill="none"
                    stroke="#438CFF"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />

                  {/* Wearer Top-Down Marker */}
                  <ellipse cx="210" cy="210" rx="34" ry="22" fill="#07090D" stroke="#929EAF" strokeOpacity="0.35" />
                  <circle cx="210" cy="209" r="13" fill="#17202E" stroke="#929EAF" strokeOpacity="0.6" />
                  <path d="M 206 196 L 210 189 L 214 196 Z" fill="#54DDF0" fillOpacity="0.8" />

                  {/* Simulated Obstacle Blip */}
                  <g>
                    <line
                      x1="210"
                      y1="210"
                      x2={blipX}
                      y2={blipY}
                      stroke="#54DDF0"
                      strokeOpacity="0.5"
                      strokeDasharray="4 3"
                    />
                    <circle
                      cx={blipX}
                      cy={blipY}
                      r={decision.intensityPercent > 0 ? 15 : 10}
                      fill="#54DDF0"
                      fillOpacity={decision.intensityPercent > 0 ? 0.18 : 0.08}
                      stroke="#54DDF0"
                      strokeOpacity={decision.intensityPercent > 0 ? 0.75 : 0.35}
                    />
                    <circle
                      cx={blipX}
                      cy={blipY}
                      r="5.5"
                      fill={decision.intensityPercent > 0 ? '#54DDF0' : '#929EAF'}
                    />
                    <text
                      x={blipX}
                      y={blipY - 14}
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {distance.toFixed(1)}m
                    </text>
                  </g>

                  {/* 6 Clickable Motor Nodes */}
                  {DIRECTION_ORDER.map((dirId) => {
                    const spec = DIRECTION_SPECS[dirId];
                    const active = direction === dirId;
                    const rad = ((spec.angleDeg - 90) * Math.PI) / 180;
                    const mx = 210 + 66 * Math.cos(rad);
                    const my = 210 + 56 * Math.sin(rad);
                    const lx = 210 + 194 * Math.cos(rad);
                    const ly = 210 + 194 * Math.sin(rad);
                    const pulsing = active && isMotorVibratingNow;

                    return (
                      <g
                        key={dirId}
                        onClick={() => {
                          setDirection(dirId);
                          handleUserModify();
                        }}
                        className="cursor-pointer"
                      >
                        {active && decision.intensityPercent > 0 && (
                          <circle
                            cx={mx}
                            cy={my}
                            r={pulsing ? 22 : 14}
                            fill="#54DDF0"
                            fillOpacity={pulsing ? 0.32 : 0.12}
                            stroke="#54DDF0"
                            strokeOpacity={pulsing ? 0.95 : 0.35}
                            strokeWidth="1.5"
                          />
                        )}
                        <circle
                          cx={mx}
                          cy={my}
                          r={active ? 10 : 7.5}
                          fill={
                            pulsing
                              ? '#54DDF0'
                              : active
                                ? '#438CFF'
                                : '#1B2433'
                          }
                          stroke={active ? '#F5F7FA' : '#929EAF'}
                          strokeOpacity={active ? 1 : 0.45}
                          strokeWidth="1.6"
                        />
                        <text
                          x={mx}
                          y={my + 3}
                          textAnchor="middle"
                          fill={pulsing ? '#07090D' : '#F5F7FA'}
                          fontSize="7"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {spec.shortLabel}
                        </text>

                        <text
                          x={lx}
                          y={ly + 3}
                          textAnchor="middle"
                          fill={active ? '#54DDF0' : '#929EAF'}
                          fontSize="9"
                          fontWeight={active ? '700' : '500'}
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {spec.label.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Motor Status Strip */}
              <div className="rounded-2xl border border-[#438CFF]/25 bg-[#07090D]/90 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-3 w-3 rounded-full transition-all duration-75 ${
                        isMotorVibratingNow
                          ? 'bg-[#54DDF0] shadow-[0_0_16px_#54DDF0]'
                          : decision.intensityPercent > 0
                            ? 'bg-[#438CFF]/45'
                            : 'bg-[#929EAF]/25'
                      }`}
                    />
                    <span className="font-mono text-xs font-semibold text-[#F5F7FA]">
                      {decision.activeMotorCode}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#54DDF0]">
                    {decision.intensityPercent === 0
                      ? 'IDLE (NO VIBRATION)'
                      : isMotorVibratingNow
                        ? 'PULSE ACTIVE'
                        : 'INTER-PULSE GAP'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 3 (4 cols): D. Decision Engine, E. Intensity, F. Final Haptic Output */}
          <div className="space-y-6 lg:col-span-4">
            {/* D. Classification and Haptic Decision Engine */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                <div className="flex items-center gap-2">
                  <Vibrate className="h-4 w-4 text-[#54DDF0]" />
                  <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                    D. Haptic Decision Engine
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-[#54DDF0]">AUTO MAPPED</span>
              </div>

              <div className="mt-4">
                <div className="font-mono text-[10px] text-[#929EAF] uppercase">
                  Selected Vibration Pattern
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <div className="font-display text-lg font-semibold text-[#F5F7FA]">
                    {decision.patternLabel}
                  </div>
                  <button
                    type="button"
                    onClick={handleTriggerBrowserTactilePreview}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#54DDF0]/40 bg-[#162336] px-2.5 py-1 font-mono text-[10px] text-[#54DDF0] transition-colors hover:border-[#54DDF0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
                  >
                    <Play className="h-3 w-3" />
                    <span>Preview Pulse</span>
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#929EAF]">
                  {decision.patternRationale}
                </p>

                {/* Live Animated Pulse Sequence Bar */}
                <div className="mt-4 rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-3">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#929EAF]">
                    <span>SIMULATED PULSE WAVEFORM</span>
                    <span className="text-[#54DDF0]">
                      CYCLE {(decision.pulseCycleMs / 1000).toFixed(2)}s
                    </span>
                  </div>
                  <div className="relative flex h-12 items-end gap-0.5 overflow-hidden rounded-lg bg-[#0D1118] px-1.5 py-1.5">
                    {decision.pulseTimeline.map((seg, i) => {
                      const widthPct = (seg.durationMs / decision.pulseCycleMs) * 100;
                      const heightPct =
                        seg.active && decision.intensityPercent > 0
                          ? Math.max(25, decision.intensityPercent)
                          : 12;
                      return (
                        <div
                          key={i}
                          style={{
                            width: `${widthPct}%`,
                            height: `${heightPct}%`,
                          }}
                          className={`rounded-sm transition-all duration-200 ${
                            seg.active && decision.intensityPercent > 0
                              ? 'bg-gradient-to-t from-[#438CFF] to-[#54DDF0]'
                              : 'bg-[#929EAF]/15'
                          }`}
                        />
                      );
                    })}
                    {/* Moving playhead line */}
                    <div
                      style={{ left: `${cycleProgress}%` }}
                      className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#F5F7FA] shadow-[0_0_8px_#F5F7FA]"
                    />
                  </div>
                </div>

                {tactileFeedbackMsg && (
                  <p className="mt-2 font-mono text-[10px] text-[#54DDF0]">
                    {tactileFeedbackMsg}
                  </p>
                )}
              </div>
            </div>

            {/* E. Distance-Based Intensity */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                  E. Distance-Based Intensity
                </h3>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    alertColors[decision.alertLevel]
                  }`}
                >
                  {decision.alertLevel}
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#929EAF]">Vibration Intensity</span>
                  <span className="font-display text-2xl font-bold text-[#54DDF0]">
                    {decision.intensityLabel}
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#07090D] p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#438CFF] to-[#54DDF0] transition-all duration-300"
                    style={{ width: `${decision.intensityPercent}%` }}
                  />
                </div>

                {/* Provisional Mapping Reference */}
                <div className="mt-4 grid grid-cols-5 gap-1">
                  {DISTANCE_INTENSITY_BANDS.map((band) => {
                    const active = band.alert === decision.alertLevel;
                    return (
                      <div
                        key={band.range}
                        className={`rounded-lg border p-1.5 text-center transition-colors ${
                          active
                            ? 'border-[#54DDF0] bg-[#162336]'
                            : 'border-[#929EAF]/12 bg-[#07090D]/70 opacity-65'
                        }`}
                      >
                        <div className="font-mono text-[9px] font-bold text-[#54DDF0]">
                          {band.intensity === 0 ? 'OFF' : `${band.intensity}%`}
                        </div>
                        <div className="mt-0.5 font-mono text-[8px] text-[#929EAF]">
                          {band.range}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* F. Final Haptic Output */}
            <div className="glass-panel relative overflow-hidden rounded-3xl border-[#54DDF0]/40 p-6">
              <TechnicalCornerTicks color="cyan" />

              <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-3">
                <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                  F. Final Haptic Output
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPacketJson((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#929EAF]/20 bg-[#07090D] px-2 py-1 font-mono text-[10px] text-[#929EAF] hover:border-[#54DDF0]/50 hover:text-[#F5F7FA]"
                >
                  <Code2 className="h-3 w-3 text-[#54DDF0]" />
                  <span>{showPacketJson ? 'Hide Packet' : 'View Packet'}</span>
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-[#929EAF]/12 bg-[#07090D]/90 p-3">
                  <dt className="font-mono text-[10px] text-[#929EAF] uppercase">
                    Classification
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                    {decision.classification}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#929EAF]/12 bg-[#07090D]/90 p-3">
                  <dt className="font-mono text-[10px] text-[#929EAF] uppercase">Distance</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#54DDF0]">
                    {decision.distanceFormatted}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#929EAF]/12 bg-[#07090D]/90 p-3">
                  <dt className="font-mono text-[10px] text-[#929EAF] uppercase">
                    Active motor
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                    {decision.activeMotorLabel}
                  </dd>
                </div>

                <div className="rounded-xl border border-[#929EAF]/12 bg-[#07090D]/90 p-3">
                  <dt className="font-mono text-[10px] text-[#929EAF] uppercase">Intensity</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[#54DDF0]">
                    {decision.intensityLabel}
                  </dd>
                </div>

                <div className="col-span-2 rounded-xl border border-[#54DDF0]/30 bg-[#121923] p-3">
                  <dt className="font-mono text-[10px] text-[#929EAF] uppercase">Pattern</dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-[#54DDF0]">
                    {decision.patternLabel}
                  </dd>
                </div>
              </dl>

              {showPacketJson && (
                <pre className="mt-3 overflow-x-auto rounded-xl border border-[#438CFF]/25 bg-[#07090D] p-3 font-mono text-[10px] leading-relaxed text-[#54DDF0]">
                  {JSON.stringify(decision.commandPacket, null, 2)}
                </pre>
              )}

              <p className="mt-3 font-mono text-[10px] text-[#929EAF]">
                Modular bridge ready: swap <code>SimulationInputAdapter</code> for live Pico 2 W
                + YOLOv11 telemetry when hardware connects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
