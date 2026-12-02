import { useState } from 'react';
import { DESIGNER_PROFILE, DISCIPLINES, TIMELINE, TOOLKIT } from '../data/portfolio';

export function AboutTimelineSection() {
  const [activeDiscipline, setActiveDiscipline] = useState<string>(DISCIPLINES[0].index);

  return (
    <div className="mx-auto w-full max-w-[1680px] px-6 pb-24 pt-10 sm:px-10 sm:pb-28 sm:pt-14 lg:px-14 xl:px-20">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="scroll-blur blur-delay-1 font-mono-hud text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] xl:text-xs">
            Perfil &amp; Enfoque
          </p>
          <h2 className="scroll-blur blur-delay-2 mt-3 text-[clamp(1.9rem,3.1vw,3.4rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]">
            Menos ruido,{' '}
            <span className="font-editorial text-[1.08em] font-normal italic text-[var(--scene-accent)]">
              más criterio
            </span>
            .
          </h2>
          <p className="scroll-blur blur-delay-3 mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base xl:text-lg">
            {DESIGNER_PROFILE.bio}
          </p>

          <p className="scroll-blur blur-delay-4 mt-7 border-t border-[var(--hairline)] pt-5 font-mono-hud text-xs leading-relaxed text-[var(--ink-muted)] xl:text-sm">
            {TOOLKIT.join(' · ')}
          </p>
        </div>

        <div className="scroll-blur blur-delay-3 space-y-8 lg:col-span-7">
          <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] px-5 py-2 xl:px-7 xl:py-3">
            <div className="divide-y divide-[var(--hairline)]">
              {DISCIPLINES.map((item) => {
                const isOpen = activeDiscipline === item.index;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onMouseEnter={() => setActiveDiscipline(item.index)}
                    onClick={() => setActiveDiscipline(item.index)}
                    className="block w-full py-3.5 text-left focus:outline-none xl:py-4"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono-hud text-xs transition-colors ${
                            isOpen ? 'text-[var(--scene-accent)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {item.index}
                        </span>
                        <h3
                          className={`text-sm font-medium transition-colors sm:text-base xl:text-lg ${
                            isOpen ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <span className="font-mono-hud text-xs text-[var(--ink-muted)]">
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                    {isOpen && (
                      <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm xl:text-base">
                        {item.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {TIMELINE.map((entry) => (
              <div
                key={entry.period}
                className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline xl:py-3.5"
              >
                <div className="text-sm text-[var(--ink)] xl:text-base">
                  {entry.role} <span className="text-[var(--ink-muted)]">— {entry.studio}</span>
                </div>
                <span className="font-mono-hud text-[11px] text-[var(--ink-muted)] xl:text-xs">
                  {entry.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
