import { ArrowRight, Compass, Cpu, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceModule } from '../data/portfolio';

const ACCENT_MAP: Record<ServiceModule['accent'], string> = {
  lime: 'text-[#D9FF00] border-[#D9FF00]/40',
  cyan: 'text-[#00F0FF] border-[#00F0FF]/40',
  crimson: 'text-[#FF2A6D] border-[#FF2A6D]/40',
};

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'DIAGNÓSTICO',
    detail: 'Auditoría visual, arquitectura de producto y objetivos de negocio.',
  },
  {
    step: '02',
    title: 'DIRECCIÓN VISUAL',
    detail: 'Moodboards ciber-editoriales, sistema cromático y prototipo conceptual.',
  },
  {
    step: '03',
    title: 'SISTEMA & UI',
    detail: 'Componentes modulares en Figma, motion specs e interacciones reales.',
  },
  {
    step: '04',
    title: 'DESPLIEGUE',
    detail: 'QA visual junto a ingeniería y activos listos para lanzar.',
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="capacidades"
      className="relative border-t border-white/10 bg-[#090B12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-3 flex items-center gap-2 font-mono-hud text-xs tracking-[0.2em] text-[#D9FF00]">
            <Cpu className="h-4 w-4" />
            <span>02 // CAPACIDADES MODULARES</span>
          </div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F8] sm:text-5xl">
            DISEÑO QUE SE SIENTE VIVO
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B0C4]">
            No se trata solo de neón sobre fondo negro: cada interfaz equilibra identidad visual
            radical, legibilidad quirúrgica y ejecución técnica lista para producción.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const accentClass = ACCENT_MAP[service.accent];
            return (
              <div
                key={service.code}
                className="cyber-chamfer border border-white/12 bg-[#0E111B] p-6 transition-colors hover:border-white/25 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`border px-2.5 py-1 font-mono-hud text-[11px] tracking-[0.16em] ${accentClass}`}
                  >
                    {service.code}
                  </span>
                  <Sparkles className="h-4 w-4 text-white/30" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold uppercase text-[#F2F4F8]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A7B0C4]">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-hud text-[11px] text-[#C6CEDF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="cyber-chamfer mt-12 border border-[#00F0FF]/25 bg-[#0D111C] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2 font-mono-hud text-xs tracking-[0.18em] text-[#00F0FF]">
            <Compass className="h-4 w-4" />
            <span>FLUJO DE TRABAJO // DE IDEA A PRODUCCIÓN</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div key={item.step} className="relative">
                <div className="flex items-center gap-2 font-display text-2xl font-bold text-[#D9FF00]">
                  <span>{item.step}</span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-white/25 lg:inline" />
                  )}
                </div>
                <div className="mt-2 font-display text-sm font-bold tracking-[0.14em] text-[#F2F4F8]">
                  {item.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8B93A7]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
