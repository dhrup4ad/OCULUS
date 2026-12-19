import { Cpu, Edit3, HeartHandshake, Sparkles, Wrench } from 'lucide-react';
import { STORY_PLACEHOLDERS } from '../data/projectInfo';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

const FOCUS_PILLARS = [
  { icon: HeartHandshake, label: 'Human-centred engineering' },
  { icon: Sparkles, label: 'Accessibility' },
  { icon: Cpu, label: 'Embedded electronics' },
  { icon: Wrench, label: 'Artificial intelligence & Robotics' },
];

export function StorySection() {
  return (
    <section
      id="our-story"
      className="relative border-b border-[#929EAF]/10 bg-[#0D1118] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Narrative & Engineering Vision */}
          <div className="lg:col-span-6">
            <RevealBlock>
              <SectionHeader
                code="10"
                eyebrow="Our Story & Vision"
                title="Built around a simple idea. Developed through engineering."
              />
            </RevealBlock>

            <RevealBlock delayMs={80}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#929EAF]">
                <p>
                  OCULUS began as a focused assistive-technology concept exploring how multizone
                  distance sensing, computer vision, and intuitive tactile alerts could work
                  together in a practical wearable format.
                </p>
                <p>
                  Through iterative experimentation, prototype integration, and continuous
                  engineering refinement, OCULUS evolved into an exploration of how AI and
                  embedded robotics can support spatial awareness without disrupting natural
                  hearing or occupying the wearer&apos;s hands.
                </p>
              </div>
            </RevealBlock>

            {/* Engineering Focus Callout */}
            <RevealBlock delayMs={120}>
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-[#438CFF]/25 bg-[#121923] px-4 py-2.5 font-mono text-xs text-[#54DDF0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#54DDF0]" />
                <span>Human-Centred Assistive Robotics Concept</span>
              </div>
            </RevealBlock>

            {/* Focus Pillars */}
            <RevealBlock delayMs={160}>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-center gap-3 rounded-xl border border-[#929EAF]/14 bg-[#07090D]/80 px-4 py-3"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#54DDF0]" />
                      <span className="font-display text-sm font-medium text-[#F5F7FA]">
                        {pillar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>

          {/* Creators & Editable Profile Slots */}
          <div id="contact" className="lg:col-span-6">
            <RevealBlock delayMs={120}>
              <div className="glass-panel relative rounded-3xl p-6 sm:p-8">
                <TechnicalCornerTicks color="blue" />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#929EAF]/12 pb-4">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#54DDF0] uppercase">
                      PROJECT CREDITS &amp; PROFILE SLOTS
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F7FA]">
                      Team &amp; Editable Project Details
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#929EAF]/20 bg-[#07090D] px-2.5 py-1 font-mono text-[10px] text-[#929EAF]">
                    <Edit3 className="h-3 w-3 text-[#54DDF0]" />
                    <span>src/data/projectInfo.ts</span>
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {STORY_PLACEHOLDERS.map((slot) => (
                    <div
                      key={slot.id}
                      className={`rounded-2xl p-4 ${
                        slot.isConfigured
                          ? 'border border-[#54DDF0]/35 bg-[#121923]/90'
                          : 'border border-dashed border-[#438CFF]/30 bg-[#07090D]/85'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#54DDF0] uppercase">
                          {slot.label}
                        </span>
                        <span className="font-mono text-[9px] text-[#929EAF] uppercase">
                          {slot.isConfigured ? 'Project Team' : 'Editable Slot'}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                        {slot.value}
                      </div>
                      <p className="mt-1 text-xs text-[#929EAF]">{slot.guidance}</p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
