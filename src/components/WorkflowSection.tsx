import { useEffect, useState } from 'react';
import { Pause, Play, RotateCw, StepForward } from 'lucide-react';
import { ARCHITECTURE_STEPS } from '../data/oculusData';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 10 ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentInfo =
    ARCHITECTURE_STEPS.find((s) => s.step === activeStep) ?? ARCHITECTURE_STEPS[0];

  const isActive = (steps: number[]) => steps.includes(activeStep);

  return (
    <section
      id="how-it-works"
      className="relative border-b border-[#929EAF]/10 bg-[#0D1118] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <SectionHeader
              code="04"
              eyebrow="How OCULUS Works"
              title="From perception to feedback."
              description="Follow the complete ten-stage architecture connecting wearable Time-of-Flight ranging, a separate direct laptop camera feed, YOLOv11 + OpenCV sensor fusion, and six directional vibration motors."
            />
          </RevealBlock>

          {/* Playback controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#438CFF]/40 bg-[#121923] px-4 py-2 font-mono text-xs text-[#F5F7FA] transition-colors hover:border-[#54DDF0]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#54DDF0]" />
                  <span>Pause Trace</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#54DDF0]" />
                  <span>Auto Trace</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((prev) => (prev >= 10 ? 1 : prev + 1));
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#929EAF]/20 bg-[#07090D] px-3.5 py-2 font-mono text-xs text-[#929EAF] transition-colors hover:border-[#54DDF0]/50 hover:text-[#F5F7FA]"
            >
              <StepForward className="h-3.5 w-3.5" />
              <span>Next Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStep(1);
                setIsPlaying(true);
              }}
              aria-label="Restart architecture flow"
              className="inline-flex items-center justify-center rounded-xl border border-[#929EAF]/20 bg-[#07090D] p-2 text-[#929EAF] transition-colors hover:border-[#54DDF0]/50 hover:text-[#F5F7FA]"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive Animated Technical Architecture Diagram */}
        <RevealBlock delayMs={100}>
          <div className="glass-panel relative mt-10 overflow-hidden rounded-3xl p-5 sm:p-8">
            <TechnicalCornerTicks color="cyan" />

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#929EAF]/12 pb-4">
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
                <span className="flex items-center gap-2 text-[#54DDF0]">
                  <span className="h-2 w-2 rounded-full bg-[#54DDF0]" />
                  WEARABLE BUS & WIRELESS TELEMETRY
                </span>
                <span className="flex items-center gap-2 text-[#438CFF]">
                  <span className="h-2 w-2 rounded-full bg-[#438CFF]" />
                  DIRECT CAMERA → LAPTOP LINE
                </span>
              </div>
              <div className="font-mono text-xs text-[#F5F7FA]">
                ACTIVE STAGE:{' '}
                <span className="text-[#54DDF0]">
                  {String(activeStep).padStart(2, '0')} / 10
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <svg
                viewBox="0 0 1080 420"
                className="min-w-[820px] w-full h-auto"
                role="img"
                aria-label="Ten-step OCULUS system architecture flow from VL53L5CX sensors and direct laptop camera to directional haptic motors"
              >
                <defs>
                  <marker
                    id="arrowCyan"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#54DDF0" />
                  </marker>
                  <marker
                    id="arrowBlue"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#438CFF" />
                  </marker>
                </defs>

                {/* Domain Zone Containers */}
                {/* Wearable Belt Zone */}
                <rect
                  x="16"
                  y="24"
                  width="365"
                  height="370"
                  rx="16"
                  fill="#07090D"
                  fillOpacity="0.65"
                  stroke="#929EAF"
                  strokeOpacity="0.18"
                  strokeDasharray="6 4"
                />
                <text
                  x="34"
                  y="48"
                  fill="#929EAF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  WEARABLE BELT SUBSYSTEM
                </text>

                {/* Direct Camera Zone */}
                <rect
                  x="412"
                  y="24"
                  width="210"
                  height="112"
                  rx="16"
                  fill="#07090D"
                  fillOpacity="0.7"
                  stroke="#438CFF"
                  strokeOpacity="0.32"
                  strokeDasharray="6 4"
                />
                <text
                  x="428"
                  y="48"
                  fill="#438CFF"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  SEPARATE CAMERA INPUT
                </text>

                {/* Laptop Processing Stage Zone */}
                <rect
                  x="714"
                  y="24"
                  width="350"
                  height="370"
                  rx="16"
                  fill="#07090D"
                  fillOpacity="0.72"
                  stroke="#54DDF0"
                  strokeOpacity="0.24"
                />
                <text
                  x="734"
                  y="48"
                  fill="#54DDF0"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LAPTOP PROCESSING STAGE
                </text>

                {/* Animated Signal Connectors */}
                {/* 1 -> 2 */}
                <path
                  d="M 198 128 L 198 158"
                  stroke={isActive([1, 2]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([1, 2]) ? '2.8' : '1.6'}
                  strokeDasharray="6 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />
                {/* 2 -> 3 */}
                <path
                  d="M 198 214 L 198 244"
                  stroke={isActive([2, 3]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([2, 3]) ? '2.8' : '1.6'}
                  strokeDasharray="6 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />
                {/* 4: Wireless Uplink Pico (Step 3) -> Laptop Fusion (Step 7) */}
                <path
                  d="M 358 272 C 495 272, 560 236, 732 236"
                  fill="none"
                  stroke={isActive([4, 7]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([4, 7]) ? '3' : '1.8'}
                  strokeDasharray="8 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />
                <rect
                  x="448"
                  y="222"
                  width="192"
                  height="26"
                  rx="6"
                  fill="#121923"
                  stroke={isActive([4]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([4]) ? '2' : '1'}
                />
                <text
                  x="544"
                  y="239"
                  textAnchor="middle"
                  fill={isActive([4]) ? '#54DDF0' : '#F5F7FA'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  04 WIRELESS UPLINK →
                </text>

                {/* 5: Separate Direct Camera Input Line -> Laptop YOLOv11 (Step 6) */}
                <path
                  d="M 608 92 L 732 92"
                  fill="none"
                  stroke={isActive([5, 6]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([5, 6]) ? '3' : '2'}
                  strokeDasharray="6 5"
                  className="animate-data-flow"
                  markerEnd="url(#arrowBlue)"
                />
                <rect
                  x="626"
                  y="68"
                  width="84"
                  height="18"
                  rx="4"
                  fill="#0D1118"
                  stroke="#438CFF"
                  strokeOpacity="0.4"
                />
                <text
                  x="668"
                  y="80"
                  textAnchor="middle"
                  fill="#54DDF0"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  DIRECT FEED
                </text>

                {/* 6 -> 7 inside Laptop */}
                <path
                  d="M 888 132 L 888 202"
                  stroke={isActive([6, 7]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([6, 7]) ? '2.8' : '1.6'}
                  strokeDasharray="6 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />

                {/* 7 -> 8 inside Laptop */}
                <path
                  d="M 888 264 L 888 302"
                  stroke={isActive([7, 8]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([7, 8]) ? '2.8' : '1.6'}
                  strokeDasharray="6 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />

                {/* 9: Wireless Downlink Laptop (Step 8) -> Pico 2 W (Step 3/10) */}
                <path
                  d="M 732 342 C 585 342, 495 306, 358 300"
                  fill="none"
                  stroke={isActive([9, 10]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([9, 10]) ? '3' : '1.8'}
                  strokeDasharray="8 6"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />
                <rect
                  x="440"
                  y="314"
                  width="206"
                  height="26"
                  rx="6"
                  fill="#121923"
                  stroke={isActive([9]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([9]) ? '2' : '1'}
                />
                <text
                  x="543"
                  y="331"
                  textAnchor="middle"
                  fill={isActive([9]) ? '#54DDF0' : '#F5F7FA'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ← 09 WIRELESS COMMANDS
                </text>

                {/* 3 -> 10 Motor control */}
                <path
                  d="M 198 308 L 198 328"
                  stroke={isActive([10]) ? '#54DDF0' : '#438CFF'}
                  strokeWidth={isActive([10]) ? '2.8' : '1.6'}
                  strokeDasharray="5 5"
                  className="animate-data-flow"
                  markerEnd="url(#arrowCyan)"
                />

                {/* Clickable Node Boxes */}
                {/* Node 1: 6x VL53L5CX */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(1); }} className="cursor-pointer">
                  <rect
                    x="36"
                    y="68"
                    width="322"
                    height="58"
                    rx="10"
                    fill={isActive([1]) ? '#16253A' : '#121923'}
                    stroke={isActive([1]) ? '#54DDF0' : '#929EAF'}
                    strokeOpacity={isActive([1]) ? 1 : 0.25}
                    strokeWidth={isActive([1]) ? '2' : '1.2'}
                  />
                  <text x="52" y="92" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 01 · DISTANCE SENSING
                  </text>
                  <text x="52" y="112" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    6 × VL53L5CX Multizone ToF Sensors
                  </text>
                </g>

                {/* Node 2: TCA9548A */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(2); }} className="cursor-pointer">
                  <rect
                    x="36"
                    y="158"
                    width="322"
                    height="54"
                    rx="10"
                    fill={isActive([2]) ? '#16253A' : '#121923'}
                    stroke={isActive([2]) ? '#54DDF0' : '#929EAF'}
                    strokeOpacity={isActive([2]) ? 1 : 0.25}
                    strokeWidth={isActive([2]) ? '2' : '1.2'}
                  />
                  <text x="52" y="180" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 02 · I²C CHANNEL ROUTING
                  </text>
                  <text x="52" y="199" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    TCA9548A Multiplexer (CH0–CH5)
                  </text>
                </g>

                {/* Node 3: Raspberry Pi Pico 2 W */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(3); }} className="cursor-pointer">
                  <rect
                    x="36"
                    y="246"
                    width="322"
                    height="62"
                    rx="10"
                    fill={isActive([3, 4, 9, 10]) ? '#16253A' : '#121923'}
                    stroke={isActive([3]) ? '#54DDF0' : '#438CFF'}
                    strokeOpacity={isActive([3, 4, 9, 10]) ? 1 : 0.35}
                    strokeWidth={isActive([3]) ? '2.2' : '1.4'}
                  />
                  <text x="52" y="270" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 03 · EMBEDDED CONTROLLER
                  </text>
                  <text x="52" y="291" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    Raspberry Pi Pico 2 W (Collect & Drive)
                  </text>
                </g>

                {/* Node 10: 6x Vibration Motors */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(10); }} className="cursor-pointer">
                  <rect
                    x="36"
                    y="330"
                    width="322"
                    height="50"
                    rx="10"
                    fill={isActive([10]) ? '#16253A' : '#121923'}
                    stroke={isActive([10]) ? '#54DDF0' : '#929EAF'}
                    strokeOpacity={isActive([10]) ? 1 : 0.25}
                    strokeWidth={isActive([10]) ? '2' : '1.2'}
                  />
                  <text x="52" y="351" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 10 · DIRECTIONAL HAPTIC OUTPUT
                  </text>
                  <text x="52" y="369" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    6 × Individual Vibration Motors
                  </text>
                </g>

                {/* Node 5: Separate Camera System */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(5); }} className="cursor-pointer">
                  <rect
                    x="426"
                    y="64"
                    width="180"
                    height="56"
                    rx="10"
                    fill={isActive([5]) ? '#16253A' : '#121923'}
                    stroke={isActive([5]) ? '#54DDF0' : '#438CFF'}
                    strokeWidth={isActive([5]) ? '2.2' : '1.4'}
                  />
                  <text x="440" y="86" fill="#438CFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 05 · DIRECT FEED
                  </text>
                  <text x="440" y="105" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    Camera → Laptop
                  </text>
                </g>

                {/* Node 6: YOLOv11 + OpenCV */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(6); }} className="cursor-pointer">
                  <rect
                    x="734"
                    y="68"
                    width="310"
                    height="62"
                    rx="10"
                    fill={isActive([6]) ? '#16253A' : '#121923'}
                    stroke={isActive([6]) ? '#54DDF0' : '#438CFF'}
                    strokeWidth={isActive([6]) ? '2.2' : '1.4'}
                  />
                  <text x="752" y="92" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 06 · COMPUTER VISION
                  </text>
                  <text x="752" y="113" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    Laptop Runs YOLOv11 & OpenCV
                  </text>
                </g>

                {/* Node 7: Fusion */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(7); }} className="cursor-pointer">
                  <rect
                    x="734"
                    y="204"
                    width="310"
                    height="60"
                    rx="10"
                    fill={isActive([7]) ? '#16253A' : '#121923'}
                    stroke={isActive([7]) ? '#54DDF0' : '#929EAF'}
                    strokeOpacity={isActive([7]) ? 1 : 0.25}
                    strokeWidth={isActive([7]) ? '2.2' : '1.2'}
                  />
                  <text x="752" y="226" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 07 · SENSOR-VISION FUSION
                  </text>
                  <text x="752" y="247" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    Combine Vision + ToF Distance
                  </text>
                </g>

                {/* Node 8: Decision Engine */}
                <g onClick={() => { setIsPlaying(false); setActiveStep(8); }} className="cursor-pointer">
                  <rect
                    x="734"
                    y="306"
                    width="310"
                    height="66"
                    rx="10"
                    fill={isActive([8]) ? '#16253A' : '#121923'}
                    stroke={isActive([8]) ? '#54DDF0' : '#929EAF'}
                    strokeOpacity={isActive([8]) ? 1 : 0.25}
                    strokeWidth={isActive([8]) ? '2.2' : '1.2'}
                  />
                  <text x="752" y="330" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    STEP 08 · HAPTIC DECISION ENGINE
                  </text>
                  <text x="752" y="351" fill="#F5F7FA" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
                    Compute Direction, Pattern & Intensity
                  </text>
                </g>
              </svg>
            </div>

            {/* Active Step Banner */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#54DDF0]/30 bg-[#07090D]/90 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#54DDF0]">
                  <span>STEP {String(currentInfo.step).padStart(2, '0')}</span>
                  <span className="text-[#929EAF]">•</span>
                  <span>{currentInfo.component}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F7FA]">
                  {currentInfo.title}
                </h3>
                <p className="mt-1 text-sm text-[#929EAF]">{currentInfo.detail}</p>
              </div>
              <div className="shrink-0 rounded-lg border border-[#438CFF]/30 bg-[#121923] px-3.5 py-2 font-mono text-xs text-[#54DDF0]">
                {currentInfo.signalLabel}
              </div>
            </div>

            {/* 10-Step Interactive Sequence Strip */}
            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {ARCHITECTURE_STEPS.map((item) => {
                const selected = item.step === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(item.step);
                    }}
                    className={`rounded-xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                      selected
                        ? 'border-[#54DDF0] bg-[#162234] shadow-[0_0_20px_rgba(84,221,240,0.16)]'
                        : 'border-[#929EAF]/14 bg-[#07090D]/70 hover:border-[#438CFF]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className={selected ? 'text-[#54DDF0]' : 'text-[#438CFF]'}>
                        STEP {String(item.step).padStart(2, '0')}
                      </span>
                      {selected && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#54DDF0]" />
                      )}
                    </div>
                    <div className="mt-1 font-display text-xs font-semibold text-[#F5F7FA]">
                      {item.title}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-[#929EAF]">
                      {item.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
