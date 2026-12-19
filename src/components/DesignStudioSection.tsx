import { useState } from 'react';
import { Box, Layers, ShieldAlert } from 'lucide-react';
import { BELT_COMPONENTS } from '../data/oculusData';
import type { BeltViewMode } from '../types/oculus';
import { RevealBlock, SectionHeader, TechnicalCornerTicks } from './common/OculusPrimitives';
import { OculusBelt3D } from './three/OculusBelt3D';

const VIEW_TABS: { id: BeltViewMode; label: string; badge: string }[] = [
  { id: 'front', label: 'Front view', badge: '000°' },
  { id: 'rear', label: 'Rear view', badge: '180°' },
  { id: 'side', label: 'Side view', badge: '090°' },
  { id: 'exploded', label: 'Exploded component view', badge: 'CAD' },
];

export function DesignStudioSection() {
  const [viewMode, setViewMode] = useState<BeltViewMode>('front');
  const [selectedComponentId, setSelectedComponentId] = useState<string>('sensors');

  const activeComponent =
    BELT_COMPONENTS.find((c) => c.id === selectedComponentId) ?? BELT_COMPONENTS[0];

  const handleSelectComponent = (id: string) => {
    const match = BELT_COMPONENTS.find((c) => c.id === id);
    if (!match) return;
    setSelectedComponentId(match.id);
    if (viewMode !== 'exploded' && match.viewFocus === 'exploded') {
      setViewMode('exploded');
    } else if (viewMode !== 'exploded') {
      setViewMode(match.viewFocus);
    }
  };

  return (
    <section
      id="design-studio"
      className="relative border-b border-[#929EAF]/10 bg-[#0D1118] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <SectionHeader
              code="08"
              eyebrow="Product Design Studio"
              title="Designed around intelligent perception."
              description="Inspect the conceptual matte-black OCULUS belt industrial design across front, rear, side, and exploded assembly views."
            />
          </RevealBlock>

          <RevealBlock delayMs={80}>
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#438CFF]/30 bg-[#121923] px-4 py-2.5 font-mono text-[11px] text-[#929EAF]">
              <ShieldAlert className="h-4 w-4 shrink-0 text-[#54DDF0]" />
              <span>CONCEPTUAL DESIGN — NOT A MANUFACTURED PRODUCT</span>
            </div>
          </RevealBlock>
        </div>

        {/* View Switcher Bar */}
        <RevealBlock delayMs={100}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#929EAF]/15 bg-[#07090D]/80 p-2.5">
            <div className="flex flex-wrap gap-2">
              {VIEW_TABS.map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                      active
                        ? 'bg-gradient-to-r from-[#438CFF] to-[#54DDF0] text-[#07090D] shadow-[0_0_20px_rgba(84,221,240,0.3)]'
                        : 'border border-[#929EAF]/20 bg-[#121923]/70 text-[#929EAF] hover:border-[#54DDF0]/40 hover:text-[#F5F7FA]'
                    }`}
                  >
                    {tab.id === 'exploded' ? (
                      <Layers className="h-3.5 w-3.5" />
                    ) : (
                      <Box className="h-3.5 w-3.5" />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-[#07090D]/80' : 'text-[#54DDF0]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="px-2 font-mono text-[10px] tracking-widest text-[#929EAF] uppercase">
              CLICK 3D PARTS OR LIST ITEMS TO INSPECT
            </div>
          </div>
        </RevealBlock>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* 3D CAD Viewport */}
          <div className="min-w-0 lg:col-span-7">
            <RevealBlock delayMs={120}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
                <TechnicalCornerTicks color="cyan" />

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#929EAF]/12 pb-3 font-mono text-[10px] tracking-widest uppercase">
                  <span className="text-[#54DDF0]">
                    VIEWPORT: {VIEW_TABS.find((t) => t.id === viewMode)?.label.toUpperCase()}
                  </span>
                  <span className="text-[#929EAF]">
                    HIGHLIGHT: {activeComponent.code} // {activeComponent.category.toUpperCase()}
                  </span>
                </div>

                <OculusBelt3D
                  variant="studio"
                  viewMode={viewMode}
                  selectedComponentId={selectedComponentId}
                  onSelectComponent={handleSelectComponent}
                  className="mt-2 h-[370px] w-full sm:h-[440px]"
                />

                {/* Active Component Label Card under 3D Viewport */}
                <div className="mt-3 rounded-2xl border border-[#54DDF0]/30 bg-[#07090D]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#54DDF0]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#54DDF0]">
                        {activeComponent.code}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                        {activeComponent.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-[#929EAF] uppercase">
                      {activeComponent.positionLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#929EAF]">
                    {activeComponent.detail}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Labelled Component Selector Stack */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            {BELT_COMPONENTS.map((comp, idx) => {
              const selected = comp.id === selectedComponentId;
              return (
                <RevealBlock key={comp.id} delayMs={idx * 60}>
                  <button
                    type="button"
                    onClick={() => handleSelectComponent(comp.id)}
                    aria-pressed={selected}
                    className={`w-full rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] ${
                      selected
                        ? 'border-[#54DDF0] bg-[#162336] shadow-[0_0_24px_rgba(84,221,240,0.14)]'
                        : 'border-[#929EAF]/15 bg-[#07090D]/80 hover:border-[#438CFF]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-[#54DDF0]">
                        {comp.code} · {comp.category.toUpperCase()}
                      </span>
                      <span className="font-mono text-[10px] text-[#929EAF]">
                        {comp.positionLabel}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-[#F5F7FA]">
                      {comp.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#929EAF]">
                      {comp.summary}
                    </p>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
