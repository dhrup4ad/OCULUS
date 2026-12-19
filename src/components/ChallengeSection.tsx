import { Compass, Eye, ShieldCheck } from 'lucide-react';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';

const CHALLENGE_POINTS = [
  {
    icon: Compass,
    code: 'GAP 01',
    title: 'Obstacles beyond immediate sweep reach',
    body: 'Traditional white canes provide reliable ground-plane feedback directly ahead, yet overhanging ledges, parked side fixtures, and waist-to-chest hazards outside the immediate sweep arc remain harder to anticipate early.',
  },
  {
    icon: Eye,
    code: 'GAP 02',
    title: 'Identifying what surrounds the wearer',
    body: 'Basic proximity beeps tell a user that something is close, not whether it is a static wall, indoor furniture, a pedestrian, or a rapidly approaching object requiring different spatial attention.',
  },
  {
    icon: ShieldCheck,
    code: 'GAP 03',
    title: 'Supplementary awareness without replacing trusted tools',
    body: 'Environmental awareness should reinforce autonomy without blocking hearing or occupying the hands. OCULUS is researched as a non-intrusive waist-worn companion alongside traditional mobility aids.',
  },
];

export function ChallengeSection() {
  return (
    <section
      id="challenge"
      className="relative border-b border-[#929EAF]/10 bg-[#0D1118] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealBlock>
              <SectionHeader
                code="02"
                eyebrow="The Challenge"
                title="Navigating the world shouldn't be a limitation."
                description="Visually impaired individuals navigate complex environments with remarkable skill using canes, guide dogs, and auditory spatial cues. Yet modern indoor and urban spaces introduce dynamic, multi-height obstacles outside ground-level sweep."
              />
            </RevealBlock>

            <div className="mt-8 space-y-4">
              {CHALLENGE_POINTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealBlock key={item.code} delayMs={idx * 90}>
                    <div className="glass-panel-interactive rounded-2xl p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#438CFF]/30 bg-[#438CFF]/10 text-[#54DDF0]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-mono text-[10px] tracking-[0.18em] text-[#54DDF0] uppercase">
                            {item.code}
                          </div>
                          <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F7FA]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#929EAF]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealBlock>
                );
              })}
            </div>
          </div>

          {/* Editorial Engineering Spatial Diagram */}
          <div className="lg:col-span-6">
            <RevealBlock delayMs={150}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
                <TechnicalCornerTicks color="blue" />
                <div className="flex items-center justify-between border-b border-[#929EAF]/12 pb-4">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#54DDF0] uppercase">
                      SPATIAL ENVELOPE COMPARISON
                    </div>
                    <div className="mt-0.5 font-display text-base font-semibold text-[#F5F7FA]">
                      Ground Sweep vs. Waist-Level Awareness Concept
                    </div>
                  </div>
                  <span className="rounded-md border border-[#929EAF]/20 bg-[#07090D] px-2.5 py-1 font-mono text-[10px] text-[#929EAF]">
                    CONCEPT DIAGRAM
                  </span>
                </div>

                {/* Clean Technical Elevation & Reach SVG */}
                <div className="mt-6 rounded-2xl border border-[#929EAF]/12 bg-[#07090D]/90 p-4">
                  <svg
                    viewBox="0 0 540 340"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Engineering diagram comparing immediate forward ground reach with proposed waist-level multi-zone obstacle awareness"
                  >
                    <defs>
                      <radialGradient id="waistGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#54DDF0" stopOpacity="0.32" />
                        <stop offset="70%" stopColor="#438CFF" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#438CFF" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="caneBeam" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#929EAF" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#929EAF" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    <g stroke="#1E293B" strokeWidth="1" strokeDasharray="3 4">
                      <line x1="20" y1="280" x2="520" y2="280" />
                      <line x1="20" y1="210" x2="520" y2="210" />
                      <line x1="20" y1="140" x2="520" y2="140" />
                      <line x1="150" y1="30" x2="150" y2="305" />
                      <line x1="300" y1="30" x2="300" y2="305" />
                      <line x1="430" y1="30" x2="430" y2="305" />
                    </g>

                    {/* Proposed waist-level awareness envelope */}
                    <ellipse cx="195" cy="175" rx="165" ry="95" fill="url(#waistGlow)" />
                    <path
                      d="M 195 175 L 360 120 A 175 110 0 0 1 360 230 Z"
                      fill="#54DDF0"
                      fillOpacity="0.14"
                      stroke="#54DDF0"
                      strokeOpacity="0.5"
                      strokeDasharray="5 4"
                    />
                    <path
                      d="M 195 175 L 65 130 A 145 90 0 0 0 65 220 Z"
                      fill="#438CFF"
                      fillOpacity="0.12"
                      stroke="#438CFF"
                      strokeOpacity="0.45"
                      strokeDasharray="5 4"
                    />

                    {/* Traditional ground cane arc */}
                    <path
                      d="M 205 182 L 295 280 L 245 280 Z"
                      fill="url(#caneBeam)"
                      stroke="#929EAF"
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="208"
                      y1="184"
                      x2="288"
                      y2="280"
                      stroke="#F5F7FA"
                      strokeOpacity="0.6"
                      strokeWidth="2"
                    />

                    {/* Minimal human architectural silhouette */}
                    <circle cx="195" cy="82" r="16" fill="#182232" stroke="#929EAF" strokeWidth="1.5" />
                    <path
                      d="M 172 108 C 172 100, 218 100, 218 108 L 222 188 L 210 188 L 207 278 L 198 278 L 195 205 L 192 278 L 183 278 L 180 188 L 168 188 Z"
                      fill="#141C28"
                      stroke="#929EAF"
                      strokeOpacity="0.7"
                      strokeWidth="1.4"
                    />

                    {/* OCULUS Belt on silhouette */}
                    <rect
                      x="170"
                      y="166"
                      width="50"
                      height="14"
                      rx="4"
                      fill="#07090D"
                      stroke="#54DDF0"
                      strokeWidth="2"
                    />
                    <circle cx="195" cy="173" r="3" fill="#54DDF0" />

                    {/* Overhanging / Mid-height & Rear obstacle indicators */}
                    <rect
                      x="385"
                      y="122"
                      width="58"
                      height="44"
                      rx="6"
                      fill="#121923"
                      stroke="#438CFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x="414"
                      y="148"
                      textAnchor="middle"
                      fill="#F5F7FA"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      MID-ZONE
                    </text>
                    <text
                      x="414"
                      y="182"
                      textAnchor="middle"
                      fill="#54DDF0"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      WAIST-HEIGHT OBSTACLE
                    </text>

                    <circle
                      cx="82"
                      cy="168"
                      r="16"
                      fill="#121923"
                      stroke="#438CFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x="82"
                      y="202"
                      textAnchor="middle"
                      fill="#929EAF"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      REAR APPROACH
                    </text>

                    {/* Labels */}
                    <text
                      x="285"
                      y="302"
                      fill="#929EAF"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      GROUND CANE CONTACT ZONE
                    </text>
                    <text
                      x="295"
                      y="88"
                      fill="#54DDF0"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      PROPOSED MULTI-ZONE SENSING + VISION
                    </text>
                    <line
                      x1="288"
                      y1="94"
                      x2="255"
                      y2="132"
                      stroke="#54DDF0"
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#438CFF]/20 bg-[#07090D]/70 p-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#438CFF]" />
                  <p className="text-xs leading-relaxed text-[#929EAF]">
                    <strong className="text-[#F5F7FA]">Supplementary design principle:</strong>{' '}
                    OCULUS is engineered to complement—never replace—a white cane or guide dog by
                    providing directional spatial cues around the waist and mid-torso plane.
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
