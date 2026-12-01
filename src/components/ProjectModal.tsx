import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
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
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040508]/88 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cyber-chamfer relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#00F0FF]/35 bg-[#0B0E16] p-5 shadow-[0_0_60px_rgba(0,240,255,0.12)] sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="font-mono-hud text-xs tracking-[0.18em] text-[#00F0FF]">
            {project.code} // {project.category}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar dossier"
            className="cyber-chamfer-sm inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-mono-hud text-xs text-[#F2F4F8] transition-colors hover:border-[#FF2A6D] hover:text-[#FF2A6D]"
          >
            <X className="h-4 w-4" />
            <span>ESC</span>
          </button>
        </div>

        <div className="mt-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-hud text-xs uppercase tracking-[0.16em] text-[#8B93A7]">
                Cliente: {project.client} · {project.year}
              </p>
              <h3
                id="modal-project-title"
                className="mt-1 font-display text-3xl font-bold uppercase text-[#F2F4F8] sm:text-4xl"
              >
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onStartBriefFromProject(project.category)}
              className="cyber-chamfer-sm inline-flex items-center gap-2 bg-[#D9FF00] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#07080C] transition-colors hover:bg-[#e7ff5e]"
            >
              <span>Solicitar Proyecto Similar</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="cyber-chamfer-sm relative mt-6 aspect-[16/9] overflow-hidden border border-white/10 bg-[#07080C]">
            <ProjectVisual project={project} />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border border-white/10 bg-[#101420] p-4"
              >
                <div className="font-display text-2xl font-bold text-[#D9FF00]">{metric.value}</div>
                <div className="mt-1 font-mono-hud text-[11px] text-[#8B93A7]">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border-l-2 border-[#FF2A6D] pl-4">
              <div className="font-mono-hud text-xs tracking-[0.16em] text-[#FF2A6D]">
                01 // EL RETO
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#C6CEDF]">{project.challenge}</p>
            </div>
            <div className="border-l-2 border-[#00F0FF] pl-4">
              <div className="font-mono-hud text-xs tracking-[0.16em] text-[#00F0FF]">
                02 // LA SOLUCIÓN
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#C6CEDF]">{project.solution}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="font-mono-hud text-xs tracking-[0.16em] text-[#8B93A7]">
              ENTREGABLES CLAVE
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono-hud text-xs text-[#F2F4F8]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D9FF00]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 font-mono-hud text-xs text-[#8B93A7] transition-colors hover:text-[#00F0FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{prevProject.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 font-mono-hud text-xs text-[#8B93A7] transition-colors hover:text-[#D9FF00]"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
