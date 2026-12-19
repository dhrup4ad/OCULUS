import { useState } from 'react';
import { ArrowUp, Check, SlidersHorizontal } from 'lucide-react';
import { PROJECT_METADATA, SOCIAL_PLACEHOLDERS } from '../data/projectInfo';
import { OculusEmblem, RevealBlock } from './common/OculusPrimitives';

export function ClosingAndFooter() {
  const [selectedSocial, setSelectedSocial] = useState<string | null>(null);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSocialObj = SOCIAL_PLACEHOLDERS.find((s) => s.id === selectedSocial);

  return (
    <>
      {/* SECTION 8 — CLOSING SECTION */}
      <section
        id="vision"
        className="relative overflow-hidden border-b border-[#929EAF]/10 bg-[#07090D] py-24 lg:py-32"
      >
        {/* Subtle concentric radar rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[340px] w-[340px] rounded-full border border-[#438CFF]/15 sm:h-[520px] sm:w-[520px]" />
          <div className="absolute h-[520px] w-[520px] rounded-full border border-[#54DDF0]/10 sm:h-[760px] sm:w-[760px]" />
          <div className="absolute h-[400px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(67,140,255,0.14),transparent_70%)] blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="mx-auto mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#54DDF0]/30 bg-[#121923]/90 shadow-[0_0_40px_rgba(84,221,240,0.2)]">
                <OculusEmblem className="h-10 w-10" />
              </div>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
              The world has more to offer than what we see.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#929EAF] sm:text-lg">
              OCULUS aims to make environmental awareness more accessible through intelligent
              sensing and intuitive haptic technology.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#438CFF]/30 bg-[#121923]/85 px-5 py-2.5 font-mono text-xs tracking-[0.18em] text-[#54DDF0] uppercase">
              <span>OCULUS — Awareness Beyond Sight.</span>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('#simulator')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#438CFF] to-[#54DDF0] px-6 py-3 text-sm font-semibold text-[#07090D] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Open Haptic Simulator</span>
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#hero')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#929EAF]/25 bg-[#121923]/80 px-5 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#54DDF0]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
              >
                <ArrowUp className="h-4 w-4 text-[#54DDF0]" />
                <span>Back to Top</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 9 — FOOTER */}
      <footer className="bg-[#0D1118] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-[#929EAF]/12 pb-10 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <OculusEmblem className="h-8 w-8" />
                <div>
                  <div className="font-display text-lg font-bold tracking-[0.2em] text-[#F5F7FA]">
                    OCULUS
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#54DDF0] uppercase">
                    Awareness Beyond Sight
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#929EAF]">
                {PROJECT_METADATA.prototypeDisclaimer}
              </p>
            </div>

            {/* Footer Navigation */}
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#929EAF] uppercase">
                Navigation
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
                {[
                  { label: 'About', href: '#our-story' },
                  { label: 'Technology', href: '#technology' },
                  { label: 'How It Works', href: '#how-it-works' },
                  { label: 'Haptic Simulator', href: '#simulator' },
                  { label: 'Our Vision', href: '#vision' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-[#929EAF] transition-colors hover:text-[#54DDF0]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media Placeholders */}
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#929EAF] uppercase">
                Channels &amp; Links (Placeholders)
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {SOCIAL_PLACEHOLDERS.map((item) => {
                  const active = selectedSocial === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedSocial((prev) => (prev === item.id ? null : item.id))
                      }
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                        active
                          ? 'border-[#54DDF0] bg-[#162336] text-[#54DDF0]'
                          : 'border-[#929EAF]/20 bg-[#07090D] text-[#929EAF] hover:border-[#438CFF]/50 hover:text-[#F5F7FA]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {activeSocialObj && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[#438CFF]/30 bg-[#07090D] px-3.5 py-2.5 font-mono text-[11px]">
                  <span className="text-[#929EAF]">
                    {activeSocialObj.label}:{' '}
                    <strong className="text-[#F5F7FA]">{activeSocialObj.handle}</strong>
                  </span>
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#54DDF0]" />
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#929EAF]">
            <span>OCULUS Assistive Perception Concept · Hardware-Software Prototype</span>
            <span>Supplementary Environmental-Awareness Aid Only</span>
          </div>
        </div>
      </footer>
    </>
  );
}
