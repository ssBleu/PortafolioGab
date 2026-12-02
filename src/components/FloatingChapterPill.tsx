import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronUp, Moon, Sun } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

export type ThemeMode = 'ink' | 'paper';

export interface ChapterMeta {
  id: string;
  index: string;
  label: string;
  subtitle?: string;
}

interface FloatingChapterPillProps {
  chapters: ChapterMeta[];
  activeIndex: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectChapter: (chapterId: string) => void;
  onStepChapter: (delta: -1 | 1) => void;
}

export function FloatingChapterPill({
  chapters,
  activeIndex,
  theme,
  onToggleTheme,
  onSelectChapter,
  onStepChapter,
}: FloatingChapterPillProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const current = chapters[activeIndex] ?? chapters[0];
  const progressPct = ((activeIndex + 1) / chapters.length) * 100;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 sm:bottom-7 sm:w-auto sm:max-w-none"
    >
      {open && (
        <nav
          aria-label="Índice de capítulos"
          className="cyber-dock-shell mb-3 shadow-2xl sm:min-w-[340px]"
        >
          <div className="divide-y divide-[var(--hairline)] p-1.5">
            {chapters.map((chapter, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(chapter.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors ${
                    isCurrent
                      ? 'text-[var(--scene-accent)]'
                      : 'text-[var(--ink)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-hud text-[11px] opacity-65">{chapter.index}</span>
                    <span className="text-sm font-medium">{chapter.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {chapter.subtitle && (
                      <span className="hidden font-mono-hud text-[10px] text-[var(--ink-muted)] sm:inline">
                        {chapter.subtitle}
                      </span>
                    )}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </div>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <div className="cyber-dock-shell shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
        <div className="relative overflow-hidden">
          <div className="flex items-center justify-between gap-1.5 p-1.5 pl-4">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label="Abrir índice de capítulos"
              className="flex min-w-0 items-center gap-2.5 pr-1.5 text-left focus:outline-none"
            >
              <span className="h-2 w-2 shrink-0 bg-[var(--scene-accent)] transition-colors duration-500" />
              <span className="hidden truncate text-xs font-semibold text-[var(--ink)] sm:inline">
                {DESIGNER_PROFILE.name}
              </span>
              <span className="hidden text-xs text-[var(--ink-muted)] opacity-45 sm:inline">//</span>
              <span className="truncate font-mono-hud text-[11px] text-[var(--ink-muted)]">
                {current.index} {current.label}
              </span>
              <ChevronUp
                className={`h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div className="flex shrink-0 items-center gap-1">
              <div className="h-4 w-px bg-[var(--hairline-strong)]" />

              <button
                type="button"
                onClick={() => onStepChapter(-1)}
                disabled={activeIndex === 0}
                aria-label="Bloque anterior"
                className="inline-flex h-7 w-7 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--scene-accent)] disabled:cursor-not-allowed disabled:opacity-25"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onStepChapter(1)}
                disabled={activeIndex === chapters.length - 1}
                aria-label="Siguiente bloque"
                className="inline-flex h-7 w-7 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--scene-accent)] disabled:cursor-not-allowed disabled:opacity-25"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>

              <div className="h-4 w-px bg-[var(--hairline-strong)]" />

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'ink' ? 'Cambiar a modo Papel' : 'Cambiar a modo Tinta'}
                className="cyber-chamfer-sm inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 font-mono-hud text-[10px] uppercase tracking-wider text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
              >
                {theme === 'ink' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[var(--scene-accent)]" />
                    <span className="hidden sm:inline">Papel</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[var(--scene-accent)]" />
                    <span className="hidden sm:inline">Tinta</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="h-[1.5px] bg-[var(--scene-accent)] opacity-70 transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
