import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface ContactFooterSectionProps {
  preselectedScope: string;
}

const SCOPES = ['UI/UX Producto', 'Dirección de Arte', 'Branding 3D', 'Web Interactiva'];

export function ContactFooterSection({ preselectedScope }: ContactFooterSectionProps) {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!preselectedScope) return;
    if (preselectedScope.includes('UI/UX')) setSelectedScope('UI/UX Producto');
    else if (preselectedScope.includes('ARTE')) setSelectedScope('Dirección de Arte');
    else if (preselectedScope.includes('BRANDING')) setSelectedScope('Branding 3D');
    else setSelectedScope('Web Interactiva');
  }, [preselectedScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contacto"
      className="relative border-t border-white/10 bg-[#06070B] pb-12 pt-20 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 font-mono-hud text-xs tracking-[0.2em] text-[#00F0FF]">
              <Sparkles className="h-4 w-4" />
              <span>04 // CONEXIÓN DIRECTA</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase leading-[1.02] text-[#F2F4F8] sm:text-5xl">
              ¿ARMAMOS TU PRÓXIMO <span className="text-[#D9FF00]">LANZAMIENTO?</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A7B0C4] sm:text-base">
              Disponible para dirección de arte, diseño de producto digital y colaboraciones con
              equipos creativos o startups ambiciosas.
            </p>

            <div className="cyber-chamfer-sm mt-7 border border-white/12 bg-[#0D1018] p-4">
              <div className="font-mono-hud text-[10px] tracking-[0.18em] text-[#8B93A7]">
                CANAL DE EMAIL DIRECTO
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-mono-hud text-sm text-[#F2F4F8] transition-colors hover:text-[#D9FF00]"
                >
                  <Mail className="h-4 w-4 text-[#00F0FF]" />
                  <span>{DESIGNER_PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="cyber-chamfer-sm inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-mono-hud text-[11px] text-[#F2F4F8] transition-colors hover:border-[#D9FF00] hover:text-[#D9FF00]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D9FF00]" />
                      <span>COPIADO</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPIAR</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {DESIGNER_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-white/10 bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-[#00F0FF]/50"
                >
                  <div>
                    <div className="font-display text-xs font-bold uppercase tracking-wider text-[#F2F4F8]">
                      {social.label}
                    </div>
                    <div className="font-mono-hud text-[10px] text-[#8B93A7]">{social.handle}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8B93A7] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00F0FF]" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="cyber-chamfer border border-white/12 bg-[#0D1018] p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#D9FF00] bg-[#D9FF00]/15 text-[#D9FF00]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase text-[#F2F4F8]">
                    TRANSMISIÓN REGISTRADA
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#A7B0C4]">
                    Gracias, <span className="text-[#F2F4F8]">{name}</span>. Tu brief sobre{' '}
                    <span className="text-[#D9FF00]">{selectedScope}</span> quedó listo para enviar.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
                        `[PORTAFOLIO] Nuevo Brief — ${selectedScope}`,
                      )}&body=${encodeURIComponent(
                        `Hola ${DESIGNER_PROFILE.name},\n\nSoy ${name} (${email}).\n\nProyecto (${selectedScope}):\n${message}`,
                      )}`}
                      className="cyber-chamfer-sm inline-flex items-center gap-2 bg-[#D9FF00] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#07080C]"
                    >
                      <span>Abrir en Correo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="border border-white/15 px-4 py-2.5 font-mono-hud text-xs text-[#8B93A7] hover:text-[#F2F4F8]"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono-hud text-[11px] tracking-[0.16em] text-[#8B93A7]">
                      DISCIPLINA PRINCIPAL
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`cyber-chamfer-sm border px-3 py-1.5 font-mono-hud text-xs transition-colors ${
                              active
                                ? 'border-[#D9FF00] bg-[#D9FF00] font-semibold text-[#07080C]'
                                : 'border-white/15 bg-white/[0.03] text-[#A7B0C4] hover:border-white/35'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block font-mono-hud text-[11px] tracking-[0.16em] text-[#8B93A7]"
                      >
                        TU NOMBRE / ESTUDIO
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Sofia Chen / Studio K"
                        className="mt-2 w-full border border-white/15 bg-[#07080C] px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#586175] focus:border-[#00F0FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-email"
                        className="block font-mono-hud text-[11px] tracking-[0.16em] text-[#8B93A7]"
                      >
                        CORREO DE CONTACTO
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@estudio.com"
                        className="mt-2 w-full border border-white/15 bg-[#07080C] px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#586175] focus:border-[#00F0FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-message"
                      className="block font-mono-hud text-[11px] tracking-[0.16em] text-[#8B93A7]"
                    >
                      CONTEXTO DEL PROYECTO Y PLAZO
                    </label>
                    <textarea
                      id="brief-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Cuéntame qué estás construyendo, objetivos visuales o fechas clave..."
                      className="mt-2 w-full border border-white/15 bg-[#07080C] px-3.5 py-2.5 text-sm text-[#F2F4F8] placeholder:text-[#586175] focus:border-[#00F0FF] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="cyber-chamfer inline-flex w-full items-center justify-center gap-2.5 bg-[#D9FF00] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.15em] text-[#07080C] transition-all hover:bg-[#e8ff62]"
                  >
                    <Send className="h-4 w-4" />
                    <span>TRANSMITIR BRIEF</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono-hud text-[11px] text-[#6E778B] sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {DESIGNER_PROFILE.name.toUpperCase()} //{' '}
            {DESIGNER_PROFILE.alias} · TODOS LOS DERECHOS RESERVADOS
          </div>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            <span>BUILD VER.2026 // LISTO PARA DESPLIEGUE ESTÁTICO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
