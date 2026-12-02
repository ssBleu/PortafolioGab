import { ArrowUpRight } from 'lucide-react';
import type { ProjectCase } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectSceneStageProps {
  project: ProjectCase;
  reversed?: boolean;
  onOpenModal: (project: ProjectCase) => void;
}

export function ProjectSceneStage({
  project,
  reversed = false,
  onOpenModal,
}: ProjectSceneStageProps) {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-6 pb-24 pt-10 sm:px-10 sm:pb-28 sm:pt-14 lg:px-14 xl:px-20">
      <div className="scroll-blur blur-delay-1 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-4 font-mono-hud text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] xl:text-xs">
        <span>
          <span className="text-[var(--scene-accent)] transition-colors duration-500">
            {project.index}
          </span>{' '}
          · {project.category}
        </span>
        <span>
          {project.client} · {project.year}
        </span>
      </div>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
          <h2 className="scroll-blur blur-delay-2 text-[clamp(2rem,3.9vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-[var(--ink)]">
            {project.title}
          </h2>

          <p className="scroll-blur blur-delay-3 mt-5 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base xl:max-w-lg xl:text-lg">
            {project.summary}
          </p>

          <div className="scroll-blur blur-delay-4 mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--scene-accent-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--scene-accent-ink)] transition-transform hover:-translate-y-0.5 xl:px-6 xl:py-3 xl:text-sm"
            >
              <span>Ver caso completo</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>

            <span className="font-mono-hud text-xs text-[var(--ink-muted)] xl:text-sm">
              {project.metrics[0]?.value} {project.metrics[0]?.label.toLowerCase()}
            </span>
          </div>
        </div>

        <div className={`scroll-blur blur-delay-3 lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            aria-label={`Ver detalles de ${project.title}`}
            className="group relative block w-full overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-2.5 text-left transition-colors hover:border-[var(--hairline-strong)] focus:outline-none xl:p-3"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--media-frame)]">
              <ProjectVisual
                project={project}
                className="brightness-[0.95] saturate-[0.9] transition-all duration-700 group-hover:scale-[1.02] group-hover:brightness-100 group-hover:saturate-100"
              />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
