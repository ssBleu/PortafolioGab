import { Award, Terminal } from 'lucide-react';
import { DESIGNER_PROFILE, TIMELINE } from '../data/portfolio';

const TOOLKIT = [
  'Figma Systems',
  'Blender / Octane',
  'Spline 3D',
  'After Effects',
  'React + TypeScript',
  'Tailwind CSS',
  'GLSL Shaders',
  'Framer / Motion',
];

export function AboutTimelineSection() {
  return (
    <section id="perfil" className="relative border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 font-mono-hud text-xs tracking-[0.2em] text-[#FF2A6D]">
            <Terminal className="h-4 w-4" />
            <span>03 // PERFIL &amp; VISIÓN</span>
          </div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-[#F2F4F8] sm:text-5xl">
            DETRÁS DEL INTERFAZ
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#C6CEDF]">{DESIGNER_PROFILE.bio}</p>

          <div className="cyber-chamfer-sm mt-7 border border-white/12 bg-[#0D1018] p-5">
            <div className="mb-3 font-mono-hud text-[11px] tracking-[0.18em] text-[#00F0FF]">
              HERRAMIENTAS &amp; ENTORNO
            </div>
            <div className="flex flex-wrap gap-2">
              {TOOLKIT.map((tool) => (
                <span
                  key={tool}
                  className="border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono-hud text-[11px] text-[#F2F4F8]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 font-mono-hud text-xs tracking-[0.18em] text-[#8B93A7]">
            <Award className="h-4 w-4 text-[#D9FF00]" />
            <span>REGISTRO DE TRAYECTORIA</span>
          </div>

          <div className="space-y-4">
            {TIMELINE.map((entry, idx) => (
              <div
                key={entry.period}
                className="cyber-chamfer-sm border border-white/12 bg-[#0D1018] p-5 transition-colors hover:border-[#00F0FF]/45 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-hud text-xs font-semibold tracking-[0.16em] text-[#D9FF00]">
                    {entry.period}
                  </span>
                  <span className="font-mono-hud text-[11px] text-[#8B93A7]">
                    {entry.studio} · {entry.location}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold uppercase text-[#F2F4F8]">
                  {entry.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B0C4]">{entry.highlight}</p>
                <div className="mt-3 font-mono-hud text-[10px] tracking-[0.18em] text-white/30">
                  LOG_ENTRY // 0{TIMELINE.length - idx}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
