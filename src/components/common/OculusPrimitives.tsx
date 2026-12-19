import { useEffect, useRef, useState, type ReactNode } from 'react';

export function OculusEmblem({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="#438CFF"
        strokeOpacity="0.35"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <circle cx="24" cy="24" r="14" stroke="#54DDF0" strokeWidth="1.75" />
      <circle cx="24" cy="24" r="4.5" fill="#F5F7FA" />
      <circle cx="24" cy="4" r="2" fill="#54DDF0" />
      <circle cx="41.3" cy="14" r="2" fill="#438CFF" />
      <circle cx="41.3" cy="34" r="2" fill="#438CFF" />
      <circle cx="24" cy="44" r="2" fill="#438CFF" />
      <circle cx="6.7" cy="34" r="2" fill="#438CFF" />
      <circle cx="6.7" cy="14" r="2" fill="#438CFF" />
    </svg>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  code?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  code,
}: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#438CFF]/25 bg-[#121923]/80 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#54DDF0] ${
          centered ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#54DDF0] shadow-[0_0_8px_#54DDF0]" />
        {code && <span className="text-[#929EAF]">{code} //</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#929EAF] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function TechnicalCornerTicks({ color = 'cyan' }: { color?: 'cyan' | 'blue' }) {
  const borderClass =
    color === 'cyan' ? 'border-[#54DDF0]/40' : 'border-[#438CFF]/40';
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r ${borderClass}`}
      />
    </>
  );
}
