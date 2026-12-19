import { useState } from 'react';
import { ArrowUpRight, Milestone } from 'lucide-react';
import { ROADMAP_MILESTONES } from '../data/oculusData';
import { RevealBlock, SectionHeader } from './common/OculusPrimitives';

export function RoadmapSection() {
  const [selectedId, setSelectedId] = useState<string>(ROADMAP_MILESTONES[0].id);

  return (
    <section
      id="roadmap"
      className="relative border-b border-[#929EAF]/10 bg-[#07090D] py-20 lg:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <SectionHeader
              code="09"
              eyebrow="Development Roadmap"
              title="Still evolving. Always innovating."
              description="OCULUS is an active engineering prototype. These seven milestones define our planned future development priorities rather than finished capabilities."
            />
          </RevealBlock>

          <RevealBlock delayMs={80}>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#438CFF]/30 bg-[#121923] px-4 py-2.5 font-mono text-[11px] text-[#54DDF0]">
              <Milestone className="h-4 w-4" />
              <span>FUTURE DEVELOPMENT GOALS (PROPOSED)</span>
            </div>
          </RevealBlock>
        </div>

        {/* Interactive Futuristic Technical Timeline */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ROADMAP_MILESTONES.map((item, idx) => {
            const active = selectedId === item.id;
            return (
              <RevealBlock key={item.id} delayMs={idx * 65}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                    active
                      ? 'border-[#54DDF0]/70 bg-[#121923] shadow-[0_0_32px_rgba(67,140,255,0.16)]'
                      : 'border-[#929EAF]/15 bg-[#0D1118]/85 hover:border-[#438CFF]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[#54DDF0]">
                        {item.code}
                      </span>
                      <span className="rounded-full border border-[#929EAF]/20 bg-[#07090D] px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-[#929EAF] uppercase">
                        Planned Goal
                      </span>
                    </div>

                    <div className="mt-2 font-mono text-[10px] tracking-wider text-[#438CFF] uppercase">
                      {item.domain}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F7FA]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#929EAF]">
                      {item.objective}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#929EAF]/12 pt-4 text-xs">
                    <div className="rounded-lg bg-[#07090D]/80 p-2.5">
                      <div className="font-mono text-[9px] text-[#929EAF] uppercase">
                        Current Baseline
                      </div>
                      <div className="mt-0.5 text-[#F5F7FA]/85">{item.currentBaseline}</div>
                    </div>
                    <div className="rounded-lg border border-[#438CFF]/20 bg-[#07090D]/90 p-2.5">
                      <div className="flex items-center justify-between font-mono text-[9px] text-[#54DDF0] uppercase">
                        <span>Target Engineering Direction</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </div>
                      <div className="mt-0.5 text-[#F5F7FA]">{item.targetOutcome}</div>
                    </div>
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
