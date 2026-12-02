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

  const sansWeight = pointer.active ? Math.round(460 + (pointer.x / 100) * 280) : 600;
  const serifWeight = pointer.active ? Math.round(320 + (pointer.x / 100) * 340) : 420;
  const serifSoft = pointer.active ? Math.round((1 - pointer.y / 100) * 100) : 55;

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

          <h1
            className="scroll-blur blur-delay-2 mt-6 text-[clamp(2.35rem,5vw,5.75rem)] leading-[1.02] tracking-[-0.032em] text-[var(--ink)] transition-[font-variation-settings] duration-200 ease-out"
            style={{ fontVariationSettings: `'wght' ${sansWeight}` }}
          >
            Diseño sistemas visuales con{' '}
            <span
              className="font-editorial text-[1.09em] italic text-[var(--scene-accent)] transition-[font-variation-settings,color] duration-200 ease-out"
              style={{
                fontVariationSettings: `'wght' ${serifWeight}, 'SOFT' ${serifSoft}, 'opsz' 72`,
              }}
            >
              precisión editorial
            </span>
            .
          </h1>

          <p className="scroll-blur blur-delay-3 mt-6 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base xl:max-w-2xl xl:text-lg">
            {DESIGNER_PROFILE.tagline}
          </p>

          <div className="scroll-blur blur-delay-4 mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onJumpToSection('obras')}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--scene-accent-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--scene-accent-ink)] transition-transform hover:-translate-y-0.5 xl:px-7 xl:py-3 xl:text-sm"
            >
              <span>Explorar obras</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('contacto')}
              className="text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] xl:text-base"
            >
              Iniciar conversación →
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
