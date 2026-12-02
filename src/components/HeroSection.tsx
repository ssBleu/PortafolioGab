import { useState, type MouseEvent } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onJumpToSection: (sectionId: string) => void;
}

export function HeroSection({ onJumpToSection }: HeroSectionProps) {
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handleHeroMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y, active: true });
  };

  const displayWeight = pointer.active ? Math.round(500 + (pointer.x / 100) * 300) : 700;

  return (
    <div
      onMouseMove={handleHeroMove}
      onMouseLeave={() => setPointer({ x: 50, y: 50, active: false })}
      className="mx-auto flex w-full max-w-[1680px] flex-col justify-center px-6 pb-24 pt-12 sm:px-10 sm:pb-28 sm:pt-16 lg:px-14 xl:px-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="scroll-blur blur-delay-1 font-mono-hud text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] xl:text-xs">
            {DESIGNER_PROFILE.role} · {DESIGNER_PROFILE.location}
          </p>

          <h1 className="scroll-blur blur-delay-2 mt-6 text-[clamp(2.1rem,4.3vw,5rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
            Diseño sistemas visuales con
            <span
              className="font-display mt-1 block whitespace-nowrap text-[clamp(1.4rem,3.3vw,4rem)] leading-[1.04] tracking-[-0.03em] text-[var(--scene-accent)] transition-[font-variation-settings,color] duration-200 ease-out"
              style={{
                fontVariationSettings: `'wght' ${displayWeight}`,
              }}
            >
              precisión editorial.
            </span>
          </h1>

          <p className="scroll-blur blur-delay-3 mt-6 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base xl:max-w-2xl xl:text-lg">
            {DESIGNER_PROFILE.tagline}
          </p>

          <div className="scroll-blur blur-delay-4 mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onJumpToSection('obras')}
              className="cyber-btn-primary group px-6 py-3 text-xs xl:px-7 xl:py-3.5"
            >
              <span>Explorar obras</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('contacto')}
              className="cyber-btn-ghost px-5 py-3 text-xs xl:px-6 xl:py-3.5"
            >
              <span>Iniciar conversación</span>
              <span className="text-[var(--scene-accent)]">-&gt;</span>
            </button>
          </div>
        </div>

        <div className="scroll-blur blur-delay-3 lg:col-span-5">
          <figure className="mx-auto max-w-[270px] sm:max-w-[330px] lg:ml-auto lg:max-w-[400px] xl:max-w-[460px] 2xl:max-w-[510px]">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-2.5 transition-colors duration-500 xl:p-3">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[var(--media-frame)]">
                <img
                  src={DESIGNER_PROFILE.portrait}
                  alt={`${DESIGNER_PROFILE.name} — ${DESIGNER_PROFILE.role}`}
                  className="h-full w-full object-contain transition-transform duration-500"
                  style={
                    pointer.active
                      ? {
                          transform: `scale(1.03) translate(${(50 - pointer.x) * 0.08}px, ${(50 - pointer.y) * 0.08}px)`,
                        }
                      : undefined
                  }
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: pointer.active ? 1 : 0,
                    background: `radial-gradient(210px circle at ${pointer.x}% ${pointer.y}%, rgba(212, 248, 61, 0.14), transparent 70%)`,
                  }}
                />
              </div>
            </div>

            <figcaption className="mt-3 flex items-center justify-between px-1 font-mono-hud text-[11px] text-[var(--ink-muted)] xl:text-xs">
              <span>{DESIGNER_PROFILE.name}</span>
              <span className="text-[var(--scene-accent)] transition-colors duration-500">
                ● {DESIGNER_PROFILE.availability}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
