import { useState } from 'react';
import { Eye, Radar, Vibrate } from 'lucide-react';
import { INTRO_CAPABILITIES } from '../data/oculusData';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

const CAPABILITY_ICONS = {
  sensing: Radar,
  vision: Eye,
  haptics: Vibrate,
};

interface InteractiveHotspot {
  id: 'sensing' | 'vision' | 'haptics';
  x: number;
  y: number;
  label: string;
  partName: string;
  detail: string;
}

const HOTSPOTS: InteractiveHotspot[] = [
  {
    id: 'sensing',
    x: 345,
    y: 120,
    label: '6 × VL53L5CX ToF Pods',
    partName: 'Perimeter Depth Ranging Modules',
    detail:
      'Six multizone Time-of-Flight sensors sit flush around the belt shell, polling 8×8 distance grids across six radial sectors.',
  },
  {
    id: 'vision',
    x: 240,
    y: 72,
    label: 'Camera + YOLOv11 Link',
    partName: 'Host Computer Vision Pipeline',
    detail:
      'A laptop-connected camera runs YOLOv11 and OpenCV to recognize obstacle categories while the Pico 2 W handles wireless sensor telemetry.',
  },
  {
    id: 'haptics',
    x: 155,
    y: 222,
    label: '6 × Directional Motors',
    partName: 'Inner Tactile Haptic Array',
    detail:
      'Six coin vibration actuators embedded along the inner belt lining translate obstacle class and distance into distinct touch pulses.',
  },
];

export function IntroducingSection() {
  const [activeId, setActiveId] = useState<'sensing' | 'vision' | 'haptics'>('sensing');
  const activeHotspot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section
      id="introducing"
      className="relative border-b border-[#929EAF]/10 bg-[#07090D] py-20 lg:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            code="03"
            eyebrow="Introducing OCULUS"
            title="Intelligence you can feel."
            description="Three integrated subsystems bridge environmental ranging, semantic visual recognition, and intuitive tactile cues around the wearer's waist."
          />
        </RevealBlock>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Three fundamental capabilities */}
          <div className="space-y-4 lg:col-span-5">
            {INTRO_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.id];
              const isActive = activeId === cap.id;
              return (
                <RevealBlock key={cap.id} delayMs={idx * 90}>
                  <button
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => setActiveId(cap.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                      isActive
                        ? 'border-[#54DDF0]/60 bg-[#121923] shadow-[0_0_32px_rgba(84,221,240,0.12)]'
                        : 'border-[#929EAF]/15 bg-[#0D1118]/85 hover:border-[#438CFF]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isActive ? 'text-[#54DDF0]' : 'text-[#438CFF]'
                          }`}
                        >
                          {cap.number}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                          {cap.title}
                        </h3>
                      </div>
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isActive
                            ? 'border-[#54DDF0]/50 bg-[#54DDF0]/15 text-[#54DDF0]'
                            : 'border-[#929EAF]/20 bg-[#07090D] text-[#929EAF]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#F5F7FA]/90">
                      {cap.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#929EAF]/12 pt-3">
                      <span className="font-mono text-[11px] text-[#54DDF0]">
                        {cap.componentRef}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-[#929EAF] uppercase">
                        {cap.statusTag}
                      </span>
                    </div>
                  </button>
                </RevealBlock>
              );
            })}
          </div>

          {/* Interactive Product Illustration with Labelled Components */}
          <div className="lg:col-span-7">
            <RevealBlock delayMs={150}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
                <TechnicalCornerTicks color="cyan" />

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#929EAF]/12 pb-4">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#54DDF0] uppercase">
                      INTERACTIVE SUBSYSTEM SCHEMATIC
                    </div>
                    <div className="mt-0.5 font-display text-lg font-semibold text-[#F5F7FA]">
                      Hover or select a module to inspect architecture
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {HOTSPOTS.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveId(spot.id)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                          activeId === spot.id
                            ? 'bg-[#54DDF0] font-semibold text-[#07090D]'
                            : 'border border-[#929EAF]/20 bg-[#07090D] text-[#929EAF] hover:text-[#F5F7FA]'
                        }`}
                      >
                        {spot.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Precision Isometric Product SVG */}
                <div className="relative mt-5 rounded-2xl border border-[#929EAF]/12 bg-[#07090D] p-4">
                  <svg
                    viewBox="0 0 520 310"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Interactive OCULUS belt schematic with clickable hardware hotspots"
                  >
                    <defs>
                      <linearGradient id="beltOuter" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#1E2736" />
                        <stop offset="50%" stopColor="#121822" />
                        <stop offset="100%" stopColor="#0C1017" />
                      </linearGradient>
                      <linearGradient id="beltInner" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0B1017" />
                        <stop offset="100%" stopColor="#151D2B" />
                      </linearGradient>
                    </defs>

                    {/* Coordinate rings */}
                    <ellipse
                      cx="260"
                      cy="160"
                      rx="210"
                      ry="112"
                      fill="none"
                      stroke="#438CFF"
                      strokeOpacity="0.16"
                      strokeDasharray="4 6"
                    />
                    <ellipse
                      cx="260"
                      cy="160"
                      rx="165"
                      ry="82"
                      fill="none"
                      stroke="#54DDF0"
                      strokeOpacity="0.2"
                    />

                    {/* Belt 3D Isometric Band */}
                    {/* Back half */}
                    <path
                      d="M 88 152 C 88 92, 432 92, 432 152 L 432 184 C 432 124, 88 124, 88 184 Z"
                      fill="url(#beltInner)"
                      stroke="#2D3748"
                      strokeWidth="1.5"
                    />
                    {/* Rear Electronics Enclosure (Pico 2 W + TCA9548A) */}
                    <rect
                      x="212"
                      y="74"
                      width="96"
                      height="32"
                      rx="6"
                      fill="#16202F"
                      stroke={activeId === 'vision' ? '#54DDF0' : '#438CFF'}
                      strokeWidth={activeId === 'vision' ? '2.2' : '1.4'}
                    />
                    <text
                      x="260"
                      y="93"
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      PICO 2 W + MUX
                    </text>

                    {/* Front outer half */}
                    <path
                      d="M 88 152 C 88 220, 432 220, 432 152 L 432 190 C 432 258, 88 258, 88 190 Z"
                      fill="url(#beltOuter)"
                      stroke="#394860"
                      strokeWidth="1.6"
                    />

                    {/* Internal cable routing dashed highlight */}
                    <path
                      d="M 102 172 C 102 228, 418 228, 418 172"
                      fill="none"
                      stroke="#438CFF"
                      strokeOpacity="0.55"
                      strokeWidth="1.6"
                      strokeDasharray="6 4"
                    />

                    {/* Front clasp */}
                    <rect
                      x="232"
                      y="214"
                      width="56"
                      height="26"
                      rx="4"
                      fill="#232D3F"
                      stroke="#54DDF0"
                      strokeOpacity="0.55"
                      strokeWidth="1.4"
                    />
                    <line x1="260" y1="214" x2="260" y2="240" stroke="#54DDF0" strokeOpacity="0.6" />

                    {/* Sensor Pods along outer band */}
                    {[
                      { x: 112, y: 176 },
                      { x: 185, y: 215 },
                      { x: 335, y: 215 },
                      { x: 408, y: 176 },
                      { x: 356, y: 114 },
                      { x: 164, y: 114 },
                    ].map((pos, i) => (
                      <g key={i}>
                        <rect
                          x={pos.x - 10}
                          y={pos.y - 7}
                          width="20"
                          height="14"
                          rx="3"
                          fill="#0D1118"
                          stroke={activeId === 'sensing' ? '#54DDF0' : '#438CFF'}
                          strokeWidth={activeId === 'sensing' ? '2' : '1.2'}
                        />
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="2.5"
                          fill={activeId === 'sensing' ? '#54DDF0' : '#438CFF'}
                        />
                      </g>
                    ))}

                    {/* Motor nodes along inner band */}
                    {[
                      { x: 145, y: 202 },
                      { x: 260, y: 202 },
                      { x: 375, y: 202 },
                      { x: 155, y: 132 },
                      { x: 365, y: 132 },
                    ].map((pos, i) => (
                      <circle
                        key={i}
                        cx={pos.x}
                        cy={pos.y}
                        r="5.5"
                        fill={activeId === 'haptics' ? '#54DDF0' : '#C9935B'}
                        fillOpacity={activeId === 'haptics' ? 0.9 : 0.65}
                        stroke="#07090D"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* Interactive Hotspots */}
                    {HOTSPOTS.map((spot) => {
                      const active = activeId === spot.id;
                      return (
                        <g
                          key={spot.id}
                          onClick={() => setActiveId(spot.id)}
                          onMouseEnter={() => setActiveId(spot.id)}
                          className="cursor-pointer"
                        >
                          {active && (
                            <circle
                              cx={spot.x}
                              cy={spot.y}
                              r="22"
                              fill="#54DDF0"
                              fillOpacity="0.16"
                              stroke="#54DDF0"
                              strokeOpacity="0.5"
                            />
                          )}
                          <circle
                            cx={spot.x}
                            cy={spot.y}
                            r="12"
                            fill="#07090D"
                            stroke={active ? '#54DDF0' : '#438CFF'}
                            strokeWidth="2"
                          />
                          <circle
                            cx={spot.x}
                            cy={spot.y}
                            r="4"
                            fill={active ? '#54DDF0' : '#F5F7FA'}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Component Technical Description */}
                <div className="mt-5 rounded-2xl border border-[#54DDF0]/30 bg-[#121923]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#54DDF0] uppercase">
                      {activeHotspot.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-[#929EAF] uppercase">
                      {activeHotspot.partName}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FA]/90">
                    {activeHotspot.detail}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
