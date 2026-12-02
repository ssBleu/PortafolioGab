import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronUp, Moon, Sun } from 'lucide-react';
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
}

export function FloatingChapterPill({
  chapters,
  activeIndex,
  theme,
  onToggleTheme,
  onSelectChapter,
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

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:bottom-7 sm:w-auto sm:max-w-none"
    >
      {open && (
        <nav
          aria-label="Índice de capítulos"
          className="mb-3 overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)]/92 p-1.5 shadow-2xl backdrop-blur-xl sm:min-w-[330px]"
        >
          <div className="divide-y divide-[var(--hairline)]">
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

      <div className="flex items-center justify-between gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-elevated)]/88 p-1.5 pl-4 shadow-[0_18px_48px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-colors duration-500">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Abrir índice de capítulos"
          className="flex min-w-0 items-center gap-2.5 pr-2 text-left focus:outline-none"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--scene-accent)] transition-colors duration-500" />
          <span className="truncate text-xs font-semibold text-[var(--ink)]">
            {DESIGNER_PROFILE.name}
          </span>
          <span className="text-xs text-[var(--ink-muted)] opacity-45">·</span>
          <span className="truncate font-mono-hud text-[11px] text-[var(--ink-muted)]">
            {current.index} {current.label}
          </span>
          <ChevronUp
            className={`h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div className="h-4 w-px shrink-0 bg-[var(--hairline-strong)]" />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'ink' ? 'Cambiar a modo Papel' : 'Cambiar a modo Tinta'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
        >
          {theme === 'ink' ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[var(--scene-accent)]" />
              <span>Papel</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[var(--scene-accent)]" />
              <span>Tinta</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
