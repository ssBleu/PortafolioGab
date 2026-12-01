import { useState } from 'react';
import { ArrowUpRight, Layers3 } from 'lucide-react';
import { PROJECTS, type ProjectCase, type ProjectCategory } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCase) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'TODOS',
  'UI/UX & OS',
  'DIRECCIÓN DE ARTE',
  'PRODUCTO',
  'BRANDING 3D',
];

const ACCENT_STYLES: Record<ProjectCase['accent'], { badge: string; border: string; text: string }> =
  {
    lime: {
      badge: 'border-[#D9FF00]/50 bg-[#D9FF00]/12 text-[#D9FF00]',
      border: 'hover:border-[#D9FF00]/60',
      text: 'text-[#D9FF00]',
    },
    cyan: {
      badge: 'border-[#00F0FF]/50 bg-[#00F0FF]/12 text-[#00F0FF]',
      border: 'hover:border-[#00F0FF]/60',
      text: 'text-[#00F0FF]',
    },
    crimson: {
      badge: 'border-[#FF2A6D]/50 bg-[#FF2A6D]/12 text-[#FF2A6D]',
      border: 'hover:border-[#FF2A6D]/60',
      text: 'text-[#FF2A6D]',
    },
  };

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('TODOS');

  const filteredProjects =
    activeCategory === 'TODOS'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="proyectos" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono-hud text-xs tracking-[0.2em] text-[#00F0FF]">
              <Layers3 className="h-4 w-4" />
              <span>01 // ARCHIVO DE PROYECTOS</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F8] sm:text-5xl">
              CASOS SELECCIONADOS
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'TODOS'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cyber-chamfer-sm border px-3.5 py-2 font-mono-hud text-[11px] tracking-[0.14em] transition-all ${
                    isActive
                      ? 'border-[#D9FF00] bg-[#D9FF00] font-bold text-[#07080C]'
                      : 'border-white/15 bg-white/[0.03] text-[#8B93A7] hover:border-white/35 hover:text-[#F2F4F8]'
                  }`}
                >
                  {category} [{count}]
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const accent = ACCENT_STYLES[project.accent];

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Abrir caso de estudio ${project.title}`}
                className={`glitch-trigger cyber-chamfer group cursor-pointer border border-white/12 bg-[#0D1018] p-4 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#D9FF00] sm:p-5 ${accent.border}`}
              >
                <div className="mb-3 flex items-center justify-between gap-2 font-mono-hud text-[11px] tracking-[0.16em]">
                  <span className={accent.text}>{project.code}</span>
                  <span className="text-[#8B93A7]">
                    {project.client} · {project.year}
                  </span>
                </div>

                <div className="cyber-chamfer-sm relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#07080C]">
                  <ProjectVisual project={project} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080C]/85 via-transparent to-transparent"
                  />
                  <span
                    className={`cyber-chamfer-sm absolute left-3 top-3 border px-2.5 py-1 font-mono-hud text-[10px] font-semibold tracking-[0.14em] backdrop-blur-md ${accent.badge}`}
                  >
                    {project.category}
                  </span>
                  <span className="cyber-chamfer-sm absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/20 bg-[#07080C]/85 px-3 py-1.5 font-mono-hud text-[10px] tracking-[0.14em] text-[#F2F4F8] backdrop-blur-md transition-colors group-hover:border-[#D9FF00] group-hover:text-[#D9FF00]">
                    <span>VER DOSSIER</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      data-text={project.title}
                      className="glitch-text font-display text-2xl font-bold uppercase tracking-wide text-[#F2F4F8] transition-colors group-hover:text-[#D9FF00]"
                    >
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A7B0C4]">
                    {project.summary}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="bg-white/[0.02] px-2.5 py-2">
                        <div className={`font-display text-base font-bold sm:text-lg ${accent.text}`}>
                          {metric.value}
                        </div>
                        <div className="mt-0.5 truncate font-mono-hud text-[10px] text-[#8B93A7]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
