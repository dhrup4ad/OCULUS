import { useState } from 'react';
import { Info } from 'lucide-react';
import { DIRECTION_ORDER, DIRECTION_SPECS } from '../engine/hapticEngine';
import type { BeltDirection } from '../types/oculus';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  // 0° = Top (Front), clockwise
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function sectorArcPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  centerDeg: number,
  spreadDeg: number
) {
  const startDeg = centerDeg - spreadDeg / 2;
  const endDeg = centerDeg + spreadDeg / 2;
  const p1 = polarToCartesian(cx, cy, outerR, startDeg);
  const p2 = polarToCartesian(cx, cy, outerR, endDeg);
  const p3 = polarToCartesian(cx, cy, innerR, endDeg);
  const p4 = polarToCartesian(cx, cy, innerR, startDeg);
  return `M ${p1.x} ${p1.y} A ${outerR} ${outerR} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${innerR} ${innerR} 0 0 0 ${p4.x} ${p4.y} Z`;
}

export function CoverageSection() {
  const [selectedDir, setSelectedDir] = useState<BeltDirection>('front');
  const activeSpec = DIRECTION_SPECS[selectedDir];

  return (
    <section
      id="coverage"
      className="relative border-b border-[#929EAF]/10 bg-[#0D1118] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            code="06"
            eyebrow="360° Environmental Awareness"
            title="Designed to sense beyond the front."
            description="Six peripheral Time-of-Flight modules and six inner haptic motors are arranged at 60° intervals around the waist to establish intended multi-directional awareness."
          />
        </RevealBlock>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Top-Down Engineering Visualization */}
          <div className="lg:col-span-7">
            <RevealBlock delayMs={80}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-8">
                <TechnicalCornerTicks color="cyan" />

                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#929EAF]/12 pb-3 font-mono text-[10px] tracking-widest uppercase">
                  <span className="text-[#54DDF0]">TOP-DOWN POLAR ENGINEERING VIEW</span>
                  <span className="text-[#929EAF]">SELECT ANY SENSOR POD TO INSPECT</span>
                </div>

                <div className="relative mx-auto max-w-[520px]">
                  <svg
                    viewBox="0 0 500 500"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Interactive top-down OCULUS belt sensor coverage diagram with six selectable sensor modules and motor nodes"
                  >
                    <defs>
                      <radialGradient id="fovActiveGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#54DDF0" stopOpacity="0.42" />
                        <stop offset="100%" stopColor="#438CFF" stopOpacity="0.06" />
                      </radialGradient>
                    </defs>

                    {/* Range calibration rings */}
                    {[95, 145, 200, 232].map((r, i) => (
                      <circle
                        key={r}
                        cx="250"
                        cy="250"
                        r={r}
                        fill="none"
                        stroke={i === 2 ? '#438CFF' : '#929EAF'}
                        strokeOpacity={i === 2 ? 0.25 : 0.14}
                        strokeDasharray={i % 2 === 0 ? '4 5' : undefined}
                      />
                    ))}

                    {/* Axis crosshairs */}
                    <line x1="250" y1="18" x2="250" y2="482" stroke="#929EAF" strokeOpacity="0.14" />
                    <line x1="18" y1="250" x2="482" y2="250" stroke="#929EAF" strokeOpacity="0.14" />

                    {/* Cardinal azimuth markers */}
                    <text x="250" y="14" textAnchor="middle" fill="#54DDF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
                      000° FRONT
                    </text>
                    <text x="250" y="495" textAnchor="middle" fill="#929EAF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                      180° REAR
                    </text>

                    {/* 6 Sensor FOV Arcs (45° nominal VL53L5CX FoV shown cleanly so inter-zone gaps remain honest!) */}
                    {DIRECTION_ORDER.map((dirId) => {
                      const spec = DIRECTION_SPECS[dirId];
                      const active = selectedDir === dirId;
                      return (
                        <g
                          key={dirId}
                          onClick={() => setSelectedDir(dirId)}
                          className="cursor-pointer"
                        >
                          <path
                            d={sectorArcPath(250, 250, 84, active ? 222 : 196, spec.angleDeg, 46)}
                            fill={active ? 'url(#fovActiveGrad)' : '#438CFF'}
                            fillOpacity={active ? 1 : 0.08}
                            stroke={active ? '#54DDF0' : '#438CFF'}
                            strokeOpacity={active ? 0.85 : 0.26}
                            strokeWidth={active ? '1.8' : '1'}
                            className="transition-all duration-300"
                          />
                        </g>
                      );
                    })}

                    {/* Belt ring chassis */}
                    <ellipse
                      cx="250"
                      cy="250"
                      rx="80"
                      ry="68"
                      fill="#121923"
                      stroke="#2D3748"
                      strokeWidth="12"
                    />
                    <ellipse
                      cx="250"
                      cy="250"
                      rx="80"
                      ry="68"
                      fill="none"
                      stroke="#438CFF"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />

                    {/* Central Wearer Top-Down Silhouette (shoulders + head) */}
                    <ellipse
                      cx="250"
                      cy="250"
                      rx="58"
                      ry="34"
                      fill="#0D1118"
                      stroke="#929EAF"
                      strokeOpacity="0.4"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx="250"
                      cy="248"
                      r="20"
                      fill="#17202E"
                      stroke="#929EAF"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    {/* Forward nose/gaze indicator */}
                    <path d="M 245 227 L 250 218 L 255 227 Z" fill="#54DDF0" fillOpacity="0.7" />

                    {/* Six Sensor Modules (outer) + Six Haptic Motors (inner) */}
                    {DIRECTION_ORDER.map((dirId) => {
                      const spec = DIRECTION_SPECS[dirId];
                      const active = selectedDir === dirId;
                      const rad = ((spec.angleDeg - 90) * Math.PI) / 180;
                      const sensorPt = {
                        x: 250 + 84 * Math.cos(rad),
                        y: 250 + 72 * Math.sin(rad),
                      };
                      const motorPt = {
                        x: 250 + 68 * Math.cos(rad),
                        y: 250 + 57 * Math.sin(rad),
                      };
                      const labelPt = polarToCartesian(250, 250, 214, spec.angleDeg);

                      return (
                        <g
                          key={dirId}
                          onClick={() => setSelectedDir(dirId)}
                          className="cursor-pointer"
                        >
                          {/* Motor dot on inner belt */}
                          <circle
                            cx={motorPt.x}
                            cy={motorPt.y}
                            r={active ? 6.5 : 4.5}
                            fill={active ? '#54DDF0' : '#C9935B'}
                            stroke="#07090D"
                            strokeWidth="1.5"
                          />

                          {/* Outer sensor pod */}
                          {active && (
                            <circle
                              cx={sensorPt.x}
                              cy={sensorPt.y}
                              r="17"
                              fill="#54DDF0"
                              fillOpacity="0.18"
                              stroke="#54DDF0"
                              strokeOpacity="0.65"
                            />
                          )}
                          <circle
                            cx={sensorPt.x}
                            cy={sensorPt.y}
                            r="10"
                            fill={active ? '#54DDF0' : '#121923'}
                            stroke={active ? '#F5F7FA' : '#438CFF'}
                            strokeWidth="1.8"
                          />
                          <text
                            x={sensorPt.x}
                            y={sensorPt.y + 3}
                            textAnchor="middle"
                            fill={active ? '#07090D' : '#F5F7FA'}
                            fontSize="7.5"
                            fontWeight="700"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {spec.shortLabel}
                          </text>

                          {/* Sector text label */}
                          <text
                            x={labelPt.x}
                            y={labelPt.y}
                            textAnchor="middle"
                            fill={active ? '#54DDF0' : '#929EAF'}
                            fontSize="9.5"
                            fontWeight={active ? '700' : '500'}
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {spec.sensorCode}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Legend */}
                <div className="mt-2 flex flex-wrap items-center justify-center gap-5 border-t border-[#929EAF]/12 pt-4 font-mono text-[11px] text-[#929EAF]">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full border border-[#438CFF] bg-[#121923]" />
                    Outer Ring: 6 × VL53L5CX Sensors
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C9935B]" />
                    Inner Ring: 6 × Coin Vibration Motors
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Interactive Sector Role Readout + Honest Coverage Disclosure */}
          <div className="space-y-5 lg:col-span-5">
            <RevealBlock delayMs={140}>
              <div className="glass-panel rounded-3xl p-6">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#54DDF0] uppercase">
                  SECTOR TELEMETRY INSPECTOR
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {DIRECTION_ORDER.map((dirId) => {
                    const spec = DIRECTION_SPECS[dirId];
                    const active = selectedDir === dirId;
                    return (
                      <button
                        key={dirId}
                        type="button"
                        onClick={() => setSelectedDir(dirId)}
                        className={`rounded-xl border px-3 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                          active
                            ? 'border-[#54DDF0] bg-[#162436] text-[#F5F7FA]'
                            : 'border-[#929EAF]/15 bg-[#07090D]/80 text-[#929EAF] hover:border-[#438CFF]/40 hover:text-[#F5F7FA]'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-[#54DDF0]">
                          {spec.sensorCode}
                        </div>
                        <div className="mt-0.5 font-display text-xs font-semibold">
                          {spec.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active module detail */}
                <div className="mt-5 rounded-2xl border border-[#54DDF0]/30 bg-[#07090D]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#929EAF]/12 pb-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#54DDF0]">
                        {activeSpec.sensorCode} · {activeSpec.fovLabel}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F5F7FA]">
                        {activeSpec.label} Sector
                      </h3>
                    </div>
                    <span className="rounded-md border border-[#438CFF]/35 bg-[#121923] px-2.5 py-1 font-mono text-[10px] text-[#F5F7FA]">
                      MUX {activeSpec.muxChannel}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#929EAF]">
                    {activeSpec.role}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#929EAF]/12 pt-4 font-mono text-xs">
                    <div>
                      <div className="text-[10px] text-[#929EAF] uppercase">Mapped Motor</div>
                      <div className="mt-0.5 text-[#F5F7FA]">{activeSpec.motorCode}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#929EAF] uppercase">Azimuth</div>
                      <div className="mt-0.5 text-[#54DDF0]">{activeSpec.angleDeg}°</div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Technical Honesty Box */}
            <RevealBlock delayMs={200}>
              <div className="rounded-2xl border border-[#438CFF]/25 bg-[#121923]/75 p-5">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#54DDF0]" />
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F5F7FA]">
                      Engineering Scope — Intended 360° Design
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#929EAF]">
                      The six-sector radial arrangement represents OCULUS&apos;s{' '}
                      <strong className="text-[#F5F7FA]">intended 360° coverage design</strong>.
                      Notice the discrete Field-of-View cones above: continuous, gap-free 360°
                      real-world obstacle coverage has not been experimentally validated, and blind
                      zones or environmental reflections remain active research areas.
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
