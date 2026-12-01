import { useEffect, useState } from 'react';
import { Menu, Sparkles, Terminal, X } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface NavbarProps {
  fxEnabled: boolean;
  onToggleFx: () => void;
}

const NAV_LINKS = [
  { href: '#proyectos', code: '01', label: 'PROYECTOS' },
  { href: '#capacidades', code: '02', label: 'CAPACIDADES' },
  { href: '#perfil', code: '03', label: 'PERFIL' },
  { href: '#contacto', code: '04', label: 'CONTACTO' },
];

export function Navbar({ fxEnabled, onToggleFx }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080C]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Inicio Gabriela Gatez"
        >
          <span className="cyber-chamfer-sm flex h-9 w-9 items-center justify-center border border-[#D9FF00]/60 bg-[#D9FF00]/10 font-display text-sm font-bold tracking-wider text-[#D9FF00] transition-colors group-hover:bg-[#D9FF00] group-hover:text-[#07080C]">
            GG
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.14em] text-[#F2F4F8]">
              <span>{DESIGNER_PROFILE.name.toUpperCase()}</span>
              <span className="hidden text-[#00F0FF] sm:inline">// {DESIGNER_PROFILE.alias}</span>
            </div>
            <div className="flex items-center gap-2 font-mono-hud text-[10px] tracking-[0.16em] text-[#8B93A7]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#D9FF00] shadow-[0_0_8px_#D9FF00]" />
              <span>SYS.ONLINE</span>
              <span className="hidden text-white/30 md:inline">|</span>
              <span className="hidden md:inline">{clock || '--:--:--'}</span>
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 font-mono-hud text-xs tracking-[0.16em] text-[#8B93A7] transition-colors hover:text-[#F2F4F8]"
            >
              <span className="text-[#00F0FF]/80 transition-colors group-hover:text-[#D9FF00]">
                {item.code}.
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleFx}
            title={fxEnabled ? 'Desactivar efectos HUD/Scanlines' : 'Activar efectos HUD/Scanlines'}
            className={`cyber-chamfer-sm hidden items-center gap-1.5 border px-3 py-2 font-mono-hud text-[11px] tracking-[0.12em] transition-all sm:inline-flex ${
              fxEnabled
                ? 'border-[#00F0FF]/50 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20'
                : 'border-white/15 bg-white/5 text-[#8B93A7] hover:text-[#F2F4F8]'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>HUD_FX: {fxEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <a
            href="#contacto"
            className="cyber-chamfer-sm inline-flex items-center gap-2 bg-[#D9FF00] px-4 py-2 font-display text-xs font-bold tracking-[0.14em] text-[#07080C] transition-transform hover:-translate-y-0.5 hover:bg-[#e8ff61]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>COLABORAR</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-[#F2F4F8] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0A0D14] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border border-white/10 bg-white/[0.02] px-3 py-2.5 font-mono-hud text-xs tracking-[0.16em] text-[#F2F4F8]"
              >
                <span>
                  <span className="mr-2 text-[#00F0FF]">{item.code}</span>
                  {item.label}
                </span>
                <span className="text-[#D9FF00]">-&gt;</span>
              </a>
            ))}
            <button
              type="button"
              onClick={onToggleFx}
              className="flex items-center justify-between border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-3 py-2.5 font-mono-hud text-xs tracking-[0.14em] text-[#00F0FF]"
            >
              <span>MODO HUD_FX</span>
              <span>{fxEnabled ? 'ACTIVADO' : 'SIGILO'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
