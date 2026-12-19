import { ArrowRight, Cpu, Layers, Radio } from 'lucide-react';
import { OculusBelt3D } from './three/OculusBelt3D';

export function HeroSection() {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden border-b border-[#929EAF]/10 bg-[#07090D] pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Background atmosphere & technical coordinate grid */}
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[640px] w-[min(960px,100vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(67,140,255,0.16),rgba(84,221,240,0.04)_45%,transparent_72%)] blur-2xl"
      />

      {/* Top HUD measurement hairline */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#929EAF]/12 pb-4 font-mono text-[11px] tracking-[0.16em] text-[#929EAF] uppercase">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#54DDF0] shadow-[0_0_10px_#54DDF0]" />
            <span className="text-[#54DDF0]">ENGINEERING THE FUTURE OF ACCESSIBILITY</span>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <span>ARCH: 6× VL53L5CX + PICO 2 W + YOLOv11</span>
            <span className="hidden sm:inline text-[#438CFF]">|</span>
            <span className="hidden sm:inline">CONCEPT PROTOTYPE</span>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left editorial product statement */}
          <div className="relative z-10 min-w-0 lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-[#438CFF]/30 bg-[#121923]/80 px-3 py-1 font-mono text-xs font-semibold tracking-[0.25em] text-[#F5F7FA] uppercase">
              OCULUS
              <span className="text-[#54DDF0]">·</span>
              <span className="text-[#929EAF] font-normal tracking-[0.14em]">
                WEARABLE SYSTEM
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Awareness Beyond{' '}
              <span className="bg-gradient-to-r from-[#F5F7FA] via-[#54DDF0] to-[#438CFF] bg-clip-text text-transparent">
                Sight.
              </span>
            </h1>

            <p className="mt-4 font-display text-lg font-medium tracking-tight text-[#54DDF0] sm:text-xl">
              Intelligent sensing. Visual intelligence. Directional feedback.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#929EAF] sm:text-lg">
              OCULUS is an AI-assisted wearable system designed to translate environmental
              information into intuitive touch-based feedback, helping visually impaired
              individuals become more aware of nearby obstacles.
            </p>

            {/* Functional CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#technology')}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#438CFF] to-[#54DDF0] px-6 py-3.5 text-sm font-semibold text-[#07090D] shadow-[0_0_32px_rgba(67,140,255,0.35)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
              >
                <span>Explore the Technology</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#simulator')}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#929EAF]/25 bg-[#121923]/80 px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] backdrop-blur-md transition-all hover:border-[#54DDF0]/60 hover:bg-[#121923] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
              >
                <span>Experience the Interface</span>
              </button>
            </div>

            {/* Technical spec summary tiles */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#929EAF]/12 pt-6">
              <div className="rounded-lg border border-[#929EAF]/12 bg-[#0D1118]/80 p-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#54DDF0] uppercase">
                  <Radio className="h-3 w-3" />
                  <span>Ranging</span>
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                  6 × 8×8 ToF
                </div>
                <div className="text-[11px] text-[#929EAF]">VL53L5CX nodes</div>
              </div>

              <div className="rounded-lg border border-[#929EAF]/12 bg-[#0D1118]/80 p-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#438CFF] uppercase">
                  <Cpu className="h-3 w-3" />
                  <span>Vision AI</span>
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                  YOLOv11
                </div>
                <div className="text-[11px] text-[#929EAF]">OpenCV fusion</div>
              </div>

              <div className="rounded-lg border border-[#929EAF]/12 bg-[#0D1118]/80 p-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#54DDF0] uppercase">
                  <Layers className="h-3 w-3" />
                  <span>Haptics</span>
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F5F7FA]">
                  6 Motors
                </div>
                <div className="text-[11px] text-[#929EAF]">Directional touch</div>
              </div>
            </div>
          </div>

          {/* Right/Center Hero Visual Focus: Realistic 3D OCULUS Belt */}
          <div className="relative min-w-0 lg:col-span-7">
            <div className="glass-panel relative overflow-hidden rounded-3xl border border-[#438CFF]/25 p-2 sm:p-4">
              {/* Concentric animated sensor rings behind 3D render */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[340px] w-[340px] rounded-full border border-[#438CFF]/15 sm:h-[460px] sm:w-[460px]" />
                <div className="animate-scan-ring absolute h-[280px] w-[280px] rounded-full border border-[#54DDF0]/35 sm:h-[380px] sm:w-[380px]" />
                <div
                  className="animate-radar-sweep absolute h-[420px] w-[420px] rounded-full opacity-25"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(84,221,240,0.32), transparent 55deg, transparent 360deg)',
                  }}
                />
              </div>

              {/* HUD top metadata overlay */}
              <div className="relative z-10 flex items-center justify-between px-3 pt-2 font-mono text-[10px] tracking-widest text-[#929EAF] uppercase">
                <span>MODEL: OCULUS-W01 BELT</span>
                <span className="flex items-center gap-1.5 text-[#54DDF0]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#54DDF0]" />
                  INTERACTIVE 3D HARDWARE CONCEPT
                </span>
              </div>

              <OculusBelt3D
                variant="hero"
                className="relative z-10 h-[380px] w-full sm:h-[470px] lg:h-[520px]"
              />

              {/* Bottom technical scale */}
              <div className="relative z-10 mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-[#929EAF]/12 px-3 pt-3 pb-1 font-mono text-[10px] text-[#929EAF]">
                <span>INTENDED COVERAGE: 6 SECTORS (60° INTERVALS)</span>
                <span>SUPPLEMENTARY ENVIRONMENTAL-AWARENESS AID</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
