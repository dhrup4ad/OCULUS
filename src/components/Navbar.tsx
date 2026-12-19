import { Menu, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { OculusEmblem } from './common/OculusPrimitives';

const NAV_ITEMS = [
  { label: 'Challenge', href: '#challenge' },
  { label: 'Overview', href: '#introducing' },
  { label: 'Architecture', href: '#how-it-works' },
  { label: 'Technology', href: '#technology' },
  { label: '360° Coverage', href: '#coverage' },
  { label: 'Design Studio', href: '#design-studio' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Our Story', href: '#our-story' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#929EAF]/15 bg-[#07090D]/88 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-[#07090D]/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0] rounded-lg px-1"
        >
          <OculusEmblem className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-[0.2em] text-[#F5F7FA]">
              OCULUS
            </span>
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#54DDF0] uppercase">
              Prototype Lab
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#929EAF] transition-colors hover:bg-[#121923] hover:text-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#simulator"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#simulator');
            }}
            className="hidden items-center gap-2 rounded-full border border-[#54DDF0]/40 bg-[#438CFF]/15 px-4 py-1.5 text-xs font-semibold text-[#F5F7FA] shadow-[0_0_24px_rgba(67,140,255,0.22)] transition-all hover:border-[#54DDF0] hover:bg-[#438CFF]/25 sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#54DDF0]" />
            <span>Haptic Simulator</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#929EAF]/20 bg-[#121923]/80 text-[#F5F7FA] transition-colors hover:border-[#54DDF0]/40 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#54DDF0]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#929EAF]/15 bg-[#0D1118]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#929EAF] transition-colors hover:bg-[#121923] hover:text-[#F5F7FA]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#simulator"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#simulator');
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-[#54DDF0]/40 bg-[#438CFF]/20 px-4 py-2.5 text-sm font-semibold text-[#F5F7FA]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#54DDF0]" />
              <span>Haptic Response Simulator</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
