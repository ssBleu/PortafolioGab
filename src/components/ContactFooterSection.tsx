import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolio';

interface ContactFooterSectionProps {
  preselectedScope: string;
}

interface InlineSelectProps {
  label: string;
  value: string;
  options: string[];
  accent?: boolean;
  onChange: (value: string) => void;
}

const SCOPES = ['UI/UX & Producto', 'Dirección de Arte', 'Branding 3D', 'Web Editorial'];
const TIMELINES = ['este mes', 'próximo trimestre', 'sin prisa'];

function InlineSelect({ label, value, options, accent = false, onChange }: InlineSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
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

  return (
    <span ref={wrapperRef} className="relative mx-1 inline-block">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 border-b pb-0.5 transition-colors focus:outline-none ${
          accent
            ? 'border-[var(--scene-accent)] text-[var(--scene-accent)]'
            : 'border-[var(--hairline-strong)] text-[var(--ink)] hover:border-[var(--scene-accent)]'
        }`}
      >
        <span>{value}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-full z-30 mt-2 min-w-[205px] overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)]/95 p-1 shadow-2xl backdrop-blur-xl"
        >
          {options.map((option) => {
            const active = option === value;
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-normal transition-colors ${
                  active
                    ? 'bg-[var(--scene-accent-bg)] font-medium text-[var(--scene-accent-ink)]'
                    : 'text-[var(--ink)] hover:bg-[var(--surface)]'
                }`}
              >
                <span>{option}</span>
                {active && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </span>
  );
}

export function ContactFooterSection({ preselectedScope }: ContactFooterSectionProps) {
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [projectTopic, setProjectTopic] = useState('');
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[0]);
  const [senderEmail, setSenderEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!preselectedScope) return;
    if (preselectedScope.includes('UI/UX') || preselectedScope.includes('PRODUCTO')) {
      setSelectedScope('UI/UX & Producto');
    } else if (preselectedScope.includes('ARTE')) {
      setSelectedScope('Dirección de Arte');
    } else if (preselectedScope.includes('BRANDING')) {
      setSelectedScope('Branding 3D');
    } else {
      setSelectedScope('Web Editorial');
    }
  }, [preselectedScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!projectTopic.trim() || !senderEmail.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
    `Consulta (${selectedScope}) — ${projectTopic}`,
  )}&body=${encodeURIComponent(
    `Hola Gabriela,\n\nBusco colaboración en ${selectedScope} para ${projectTopic} (plazo: ${selectedTimeline}).\n\nPuedes escribirme a: ${senderEmail}`,
  )}`;

  return (
    <footer className="mx-auto w-full max-w-[1680px] px-6 pb-28 pt-12 sm:px-10 sm:pb-32 sm:pt-16 lg:px-14 xl:px-20">
      <p className="scroll-blur blur-delay-1 font-mono-hud text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] xl:text-xs">
        Contacto
      </p>

      {submitted ? (
        <div className="scroll-blur blur-delay-2 mt-6 rounded-3xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-8 xl:p-10">
          <p className="font-mono-hud text-xs uppercase tracking-widest text-[var(--scene-accent)]">
            Mensaje preparado
          </p>
          <p className="mt-3 max-w-3xl text-2xl font-medium leading-snug text-[var(--ink)] sm:text-3xl xl:text-4xl">
            &ldquo;Hola Gabriela, busco ayuda en{' '}
            <span className="font-editorial italic text-[var(--scene-accent)]">
              {selectedScope}
            </span>{' '}
            para{' '}
            <span className="underline decoration-[var(--hairline-strong)] underline-offset-4">
              {projectTopic}
            </span>{' '}
            ({selectedTimeline}). Escríbeme a {senderEmail}.&rdquo;
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--scene-accent-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--scene-accent-ink)] xl:px-7 xl:py-3 xl:text-sm"
            >
              <span>Abrir en correo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] xl:text-sm"
            >
              Editar consulta
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="scroll-blur blur-delay-2 mt-6">
          <div className="max-w-5xl text-[clamp(1.45rem,2.85vw,3.15rem)] font-medium leading-[1.64] tracking-tight text-[var(--ink)]">
            <span>Hola Gabriela, busco ayuda con</span>
            <InlineSelect
              label="Disciplina del proyecto"
              value={selectedScope}
              options={SCOPES}
              accent
              onChange={setSelectedScope}
            />
            <span>para</span>
            <input
              type="text"
              required
              value={projectTopic}
              onChange={(e) => setProjectTopic(e.target.value)}
              placeholder="tu marca o producto"
              aria-label="Nombre de tu marca o proyecto"
              className="mx-1.5 w-full max-w-[260px] border-b border-[var(--hairline-strong)] bg-transparent px-1 pb-0.5 text-[var(--ink)] placeholder:text-[var(--ink-placeholder)] focus:border-[var(--scene-accent)] focus:outline-none sm:max-w-[360px] xl:max-w-[440px]"
            />
            <span>con plazo</span>
            <InlineSelect
              label="Plazo estimado"
              value={selectedTimeline}
              options={TIMELINES}
              onChange={setSelectedTimeline}
            />
            <span>. Escríbeme a</span>
            <input
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="tu@email.com"
              aria-label="Tu correo electrónico"
              className="mx-1.5 w-full max-w-[230px] border-b border-[var(--hairline-strong)] bg-transparent px-1 pb-0.5 text-[var(--ink)] placeholder:text-[var(--ink-placeholder)] focus:border-[var(--scene-accent)] focus:outline-none sm:max-w-[300px] xl:max-w-[380px]"
            />
            <span>.</span>
          </div>

          <div className="scroll-blur blur-delay-3 mt-10 flex flex-wrap items-center gap-6">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--scene-accent-bg)] px-6 py-2.5 text-xs font-semibold text-[var(--scene-accent-ink)] transition-transform hover:-translate-y-0.5 xl:px-7 xl:py-3 xl:text-sm"
            >
              <span>Preparar envío</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${DESIGNER_PROFILE.email}`}
                className="font-mono-hud text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] xl:text-sm"
              >
                {DESIGNER_PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono-hud text-[10px] text-[var(--ink-muted)] transition-colors hover:border-[var(--scene-accent)] hover:text-[var(--scene-accent)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--scene-accent)]" />
                    <span className="text-[var(--scene-accent)]">Copiado</span>
                  </>
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="scroll-blur blur-delay-4 mt-16 flex flex-col justify-between gap-4 border-t border-[var(--hairline)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center xl:text-sm">
        <div>
          © {new Date().getFullYear()} {DESIGNER_PROFILE.name} — {DESIGNER_PROFILE.location}
        </div>
        <div className="flex flex-wrap gap-6">
          {DESIGNER_PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--ink)]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
