import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectCase } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectCase | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCase) => void;
  onStartBriefFromProject: (category: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
  onStartBriefFromProject,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus?.();
    };
  }, [Boolean(project)]);

  useEffect(() => {
    if (!project) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
    const prev = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(currentIndex + 1) % PROJECTS.length];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        onSelectProject(prev);
        return;
      }
      if (event.key === 'ArrowRight') {
        onSelectProject(next);
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-10"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <div className="font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            {project.index} · {project.category} · {project.year}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar caso de estudio"
            className="cyber-btn-ghost px-3.5 py-1.5 text-[11px]"
          >
            <X className="h-3.5 w-3.5" />
            <span>ESC</span>
          </button>
        </div>

        <div className="mt-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs text-[var(--ink-muted)]">{project.client}</p>
              <h3
                id="modal-project-title"
                className="mt-1 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-4xl"
              >
                {project.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cyber-btn-ghost px-4 py-2.5 text-xs"
                >
                  <span>Ver proyecto</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onStartBriefFromProject(project.category)}
                className="cyber-btn-primary px-5 py-2.5 text-xs"
              >
                <span>Proyecto similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--media-frame)]">
            <ProjectVisual project={project} />
          </div>

          <div className="mt-6 grid divide-y divide-[var(--hairline)] rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="px-5 py-4">
                <div className="text-2xl font-semibold text-[var(--scene-accent)]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-[var(--ink-muted)]">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                El reto
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]/85">
                {project.challenge}
              </p>
            </div>
            <div>
              <div className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                La solución
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]/85">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-[var(--hairline)] pt-5">
            <div className="font-mono-hud text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Entregables
            </div>
            <p className="mt-2 text-sm text-[var(--ink)]/85">
              {project.deliverables.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[var(--hairline)] pt-5">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="cyber-btn-ghost px-3 py-1.5 text-[11px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{prevProject.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="cyber-btn-ghost px-3 py-1.5 text-[11px]"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
