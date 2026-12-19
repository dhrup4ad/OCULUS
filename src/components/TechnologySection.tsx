import { useState } from 'react';
import { Camera, Cpu, Layers, Radar, Server, Vibrate } from 'lucide-react';
import { TECHNOLOGY_CARDS } from '../data/oculusData';
import { RevealBlock, SectionHeader } from './common/OculusPrimitives';

const TECH_ICONS: Record<string, typeof Radar> = {
  vl53l5cx: Radar,
  'pico-2-w': Cpu,
  yolov11: Layers,
  'camera-system': Camera,
  'haptic-system': Vibrate,
  'processing-system': Server,
};

function TechMiniIllustration({ id, isActive }: { id: string; isActive: boolean }) {
  if (id === 'vl53l5cx') {
    // Interactive-feeling 8x8 depth matrix preview
    return (
      <div className="grid grid-cols-8 gap-1 rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2.5">
        {Array.from({ length: 64 }).map((_, idx) => {
          const r = Math.floor(idx / 8);
          const c = idx % 8;
          const dist = Math.hypot(r - 3.5, c - 3.5);
          const intensity = Math.max(0.15, 1 - dist / 4.8);
          return (
            <div
              key={idx}
              className="aspect-square rounded-[2px] transition-all duration-300"
              style={{
                backgroundColor: isActive
                  ? `rgba(84, 221, 240, ${intensity})`
                  : `rgba(67, 140, 255, ${intensity * 0.85})`,
              }}
            />
          );
        })}
      </div>
    );
  }

  if (id === 'pico-2-w') {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
        <rect x="44" y="18" width="132" height="60" rx="6" fill="#0F352A" stroke="#54DDF0" strokeOpacity="0.45" />
        <rect x="86" y="34" width="32" height="28" rx="3" fill="#161D28" stroke="#929EAF" strokeOpacity="0.5" />
        <rect x="132" y="28" width="28" height="40" rx="2" fill="#232D3F" stroke="#438CFF" />
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <rect x={54 + i * 11} y="12" width="4" height="6" fill="#C9935B" />
            <rect x={54 + i * 11} y="78" width="4" height="6" fill="#C9935B" />
          </g>
        ))}
        <circle cx="62" cy="48" r="3" fill="#54DDF0" />
      </svg>
    );
  }

  if (id === 'yolov11') {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
        <rect x="26" y="18" width="66" height="60" rx="4" fill="none" stroke="#54DDF0" strokeWidth="1.5" strokeDasharray="4 2" />
        <rect x="26" y="8" width="46" height="12" rx="2" fill="#54DDF0" />
        <text x="30" y="17" fill="#07090D" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          HUMAN
        </text>
        <rect x="118" y="28" width="76" height="48" rx="4" fill="none" stroke="#438CFF" strokeWidth="1.5" />
        <rect x="118" y="18" width="58" height="12" rx="2" fill="#438CFF" />
        <text x="122" y="27" fill="#07090D" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FURNITURE
        </text>
      </svg>
    );
  }

  if (id === 'camera-system') {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
        <circle cx="72" cy="48" r="28" fill="#121923" stroke="#438CFF" strokeWidth="1.6" />
        <circle cx="72" cy="48" r="17" fill="#0B1017" stroke="#54DDF0" strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="72" cy="48" r="7" fill="#54DDF0" fillOpacity="0.4" />
        <path d="M 104 48 L 194 48" stroke="#54DDF0" strokeWidth="2" strokeDasharray="5 4" />
        <rect x="150" y="34" width="48" height="28" rx="4" fill="#121923" stroke="#929EAF" strokeOpacity="0.4" />
        <text x="174" y="51" textAnchor="middle" fill="#F5F7FA" fontSize="8" fontFamily="JetBrains Mono, monospace">
          HOST
        </text>
      </svg>
    );
  }

  if (id === 'haptic-system') {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * Math.PI) / 3 - Math.PI / 2;
          const cx = 110 + Math.cos(angle) * 30;
          const cy = 48 + Math.sin(angle) * 24;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="9" fill="#121923" stroke="#C9935B" strokeWidth="1.4" />
              <circle cx={cx} cy={cy} r="3" fill={i === 0 ? '#54DDF0' : '#438CFF'} />
            </g>
          );
        })}
        <ellipse cx="110" cy="48" rx="30" ry="24" fill="none" stroke="#438CFF" strokeOpacity="0.3" strokeDasharray="3 3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 96" className="h-24 w-full rounded-xl border border-[#929EAF]/15 bg-[#07090D] p-2">
      <rect x="20" y="20" width="54" height="22" rx="4" fill="#121923" stroke="#54DDF0" strokeOpacity="0.5" />
      <text x="47" y="34" textAnchor="middle" fill="#54DDF0" fontSize="8" fontFamily="JetBrains Mono, monospace">
        TOF BUS
      </text>
      <rect x="20" y="54" width="54" height="22" rx="4" fill="#121923" stroke="#438CFF" strokeOpacity="0.6" />
      <text x="47" y="68" textAnchor="middle" fill="#438CFF" fontSize="8" fontFamily="JetBrains Mono, monospace">
        CAM AI
      </text>
      <path d="M 74 31 L 116 48 M 74 65 L 116 48" stroke="#54DDF0" strokeWidth="1.5" />
      <rect x="116" y="24" width="82" height="48" rx="6" fill="#162234" stroke="#54DDF0" />
      <text x="157" y="45" textAnchor="middle" fill="#F5F7FA" fontSize="9" fontFamily="JetBrains Mono, monospace">
        FUSION ENGINE
      </text>
      <text x="157" y="58" textAnchor="middle" fill="#929EAF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        HAPTIC COMMANDS
      </text>
    </svg>
  );
}

export function TechnologySection() {
  const [selectedTechId, setSelectedTechId] = useState<string>('vl53l5cx');

  return (
    <section
      id="technology"
      className="relative border-b border-[#929EAF]/10 bg-[#07090D] py-20 lg:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            code="05"
            eyebrow="The Technology"
            title="Engineered with purpose."
            description="Every module in the OCULUS architecture balances wearable hardware simplicity with real-time spatial and visual intelligence."
          />
        </RevealBlock>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECHNOLOGY_CARDS.map((card, idx) => {
            const Icon = TECH_ICONS[card.id] ?? Cpu;
            const isSelected = selectedTechId === card.id;
            return (
              <RevealBlock key={card.id} delayMs={idx * 70}>
                <article
                  onClick={() => setSelectedTechId(card.id)}
                  onMouseEnter={() => setSelectedTechId(card.id)}
                  className={`glass-panel-interactive flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 ${
                    isSelected
                      ? 'border-[#54DDF0]/55 shadow-[0_0_36px_rgba(67,140,255,0.16)]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#54DDF0] uppercase">
                        {card.tag}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#438CFF]/30 bg-[#121923] text-[#54DDF0]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#F5F7FA]">
                      {card.title}
                    </h3>
                    <div className="mt-0.5 text-xs font-medium text-[#438CFF]">
                      {card.subtitle}
                    </div>

                    <div className="mt-4">
                      <TechMiniIllustration id={card.id} isActive={isSelected} />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#F5F7FA]/90">
                      {card.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#929EAF]/12 pt-4">
                      {card.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs text-[#929EAF]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#54DDF0]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#929EAF]/12 pt-3 font-mono text-[10px] text-[#929EAF]">
                    <span className="uppercase">{card.statusNote}</span>
                    <span className="text-[#54DDF0]">ACTIVE</span>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* Multiplexing Hardware Bridge Strip */}
        <RevealBlock delayMs={180}>
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#438CFF]/25 bg-[#121923]/75 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#54DDF0]/30 bg-[#07090D] font-mono text-xs font-bold text-[#54DDF0]">
                I²C
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-[#F5F7FA]">
                  TCA9548A 8-Channel I²C Multiplexer Bridge
                </h4>
                <p className="mt-0.5 text-xs text-[#929EAF]">
                  Allows all six identical VL53L5CX Time-of-Flight sensors to share one
                  microcontroller I²C bus without address collisions across channels CH0–CH5.
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-md border border-[#929EAF]/20 bg-[#07090D] px-3 py-1.5 font-mono text-[10px] text-[#54DDF0] uppercase">
              CHANNELS CH0–CH5 MAPPED
            </span>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
