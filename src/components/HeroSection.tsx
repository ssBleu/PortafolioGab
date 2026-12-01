import { ArrowDownRight, ArrowUpRight, Cpu, MapPin, ShieldCheck } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  fxEnabled: boolean;
}

export function HeroSection({ fxEnabled }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-8 h-96 w-96 rounded-full bg-[#00F0FF]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-[#D9FF00]/10 blur-[140px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="cyber-chamfer-sm inline-flex items-center gap-2 border border-[#D9FF00]/50 bg-[#D9FF00]/10 px-3 py-1 font-mono-hud text-[11px] font-medium tracking-[0.16em] text-[#D9FF00]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D9FF00]" />
              {DESIGNER_PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-hud text-[11px] tracking-[0.14em] text-[#8B93A7]">
              <MapPin className="h-3 w-3 text-[#00F0FF]" />
              {DESIGNER_PROFILE.location}
            </span>
          </div>

          <p className="mb-3 font-mono-hud text-xs uppercase tracking-[0.22em] text-[#00F0FF]">
            {DESIGNER_PROFILE.nodeCode} // {DESIGNER_PROFILE.role}
          </p>

          <h1 className="glitch-trigger font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#F2F4F8] sm:text-6xl xl:text-[66px]">
            <span className="block">{DESIGNER_PROFILE.headlineTop}</span>
            <span
              data-text={DESIGNER_PROFILE.headlineAccent}
              className="glitch-text my-1 block text-[#D9FF00]"
            >
              {DESIGNER_PROFILE.headlineAccent}
            </span>
            <span className="block text-[#F2F4F8]/92">{DESIGNER_PROFILE.headlineBottom}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7B0C4] sm:text-lg">
            {DESIGNER_PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="cyber-chamfer inline-flex items-center gap-3 bg-[#D9FF00] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#07080C] transition-all hover:-translate-y-0.5 hover:bg-[#e9ff66] hover:shadow-[0_0_28px_rgba(217,255,0,0.35)]"
            >
              <span>Explorar Casos [04]</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contacto"
              className="cyber-chamfer inline-flex items-center gap-3 border border-[#00F0FF]/50 bg-[#00F0FF]/8 px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F2F4F8] transition-all hover:-translate-y-0.5 hover:border-[#00F0FF] hover:bg-[#00F0FF]/16 hover:text-[#00F0FF]"
            >
              <span>Enviar Brief</span>
              <ArrowUpRight className="h-4 w-4 text-[#00F0FF]" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:gap-6">
            {DESIGNER_PROFILE.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold text-[#F2F4F8] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono-hud text-[11px] leading-snug text-[#8B93A7]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 border border-[#00F0FF]/25 bg-gradient-to-br from-[#00F0FF]/10 via-transparent to-[#D9FF00]/10 blur-sm"
            />

            <div className="cyber-chamfer relative border border-white/15 bg-[#0D1018] p-2.5 shadow-2xl">
              <div className="mb-2 flex items-center justify-between px-2 pt-1 font-mono-hud text-[10px] tracking-[0.16em] text-[#8B93A7]">
                <span className="flex items-center gap-1.5 text-[#00F0FF]">
                  <Cpu className="h-3 w-3" />
                  CAM_01 // PORTRAIT_SYNC
                </span>
                <span>LAT 40.41 / LON -3.70</span>
              </div>

              <div className="cyber-chamfer-sm relative aspect-square overflow-hidden border border-white/10 bg-[#07080C]">
                <img
                  src={DESIGNER_PROFILE.portrait}
                  alt={`${DESIGNER_PROFILE.name} — Directora de Arte y Diseñadora UI/UX`}
                  className="h-full w-full object-contain transition-transform duration-700 hover:scale-[1.03]"
                />

                {fxEnabled && (
                  <div
                    aria-hidden="true"
                    className="animate-hud-sweep pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#00F0FF]/18 to-transparent"
                  />
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 border border-white/12 bg-[#07080C]/90 p-3">
                <div>
                  <div className="font-display text-base font-bold tracking-wider text-[#F2F4F8]">
                    {DESIGNER_PROFILE.name.toUpperCase()}
                  </div>
                  <div className="font-mono-hud text-[10px] tracking-[0.15em] text-[#D9FF00]">
                    ART DIRECTOR &amp; PRODUCT UI
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-sm border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-2 py-1 font-mono-hud text-[10px] text-[#00F0FF]">
                  <ShieldCheck className="h-3 w-3" />
                  <span>VERIFIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
