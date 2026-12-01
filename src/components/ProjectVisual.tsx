import type { ProjectCase } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectCase;
}

function KineticSynthArtwork() {
  const waveBars = [
    22, 48, 34, 72, 92, 54, 80, 38, 66, 98, 76, 44, 84, 58, 90, 42, 68, 52, 82, 36, 62, 74, 40, 28,
  ];
  const knobs = [0, 1, 2, 3, 4, 5];
  const pads = Array.from({ length: 16 }, (_, idx) => idx);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#06080E] p-4 transition-transform duration-700 group-hover:scale-[1.03]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(217,255,0,0.16),transparent_48%),radial-gradient(circle_at_75%_80%,rgba(0,240,255,0.16),transparent_50%)]"
      />
      <svg
        viewBox="0 0 800 500"
        className="relative h-full w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
        role="img"
        aria-label="Ilustración técnica de sintetizador modular KINETIC SYNTH X1"
      >
        <defs>
          <linearGradient id="synthBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B202C" />
            <stop offset="55%" stopColor="#0E121B" />
            <stop offset="100%" stopColor="#080A0F" />
          </linearGradient>
          <linearGradient id="oledScreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06121A" />
            <stop offset="100%" stopColor="#03070B" />
          </linearGradient>
          <linearGradient id="waveStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="55%" stopColor="#D9FF00" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>

        {/* Chassis */}
        <polygon
          points="75,65 700,65 735,100 735,435 105,435 75,405"
          fill="url(#synthBody)"
          stroke="#2A3347"
          strokeWidth="2"
        />
        <polygon
          points="90,80 692,80 720,108 720,420 112,420 90,398"
          fill="#0B0E16"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Top Header Strip */}
        <rect x="118" y="98" width="12" height="12" fill="#D9FF00" />
        <rect x="138" y="102" width="90" height="4" fill="#3B455E" />
        <rect x="598" y="100" width="94" height="8" rx="2" fill="#131B29" />
        <circle cx="672" cy="104" r="3" fill="#00F0FF" />
        <circle cx="656" cy="104" r="3" fill="#D9FF00" />

        {/* OLED Spectrum Display */}
        <rect
          x="118"
          y="128"
          width="340"
          height="148"
          rx="6"
          fill="url(#oledScreen)"
          stroke="#00F0FF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <line x1="118" y1="202" x2="458" y2="202" stroke="#00F0FF" strokeOpacity="0.16" strokeDasharray="4 4" />
        <line x1="288" y1="128" x2="288" y2="276" stroke="#00F0FF" strokeOpacity="0.16" strokeDasharray="4 4" />

        {/* Spectrum Bars */}
        {waveBars.map((val, idx) => {
          const x = 136 + idx * 13;
          const height = val * 0.95;
          const y = 252 - height;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="7"
              height={height}
              rx="1.5"
              fill={idx % 3 === 0 ? '#D9FF00' : '#00F0FF'}
              fillOpacity={0.82}
            />
          );
        })}

        {/* Overlay Harmonic Curve */}
        <path
          d="M126 184 C162 140, 198 228, 240 164 C282 108, 322 224, 368 156 C400 118, 428 190, 450 166"
          fill="none"
          stroke="url(#waveStroke)"
          strokeWidth="2.5"
        />

        {/* Rotary Encoders Matrix */}
        {knobs.map((idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const cx = 518 + col * 80;
          const cy = 160 + row * 82;
          const angle = -135 + idx * 45;
          return (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="26"
                fill="none"
                stroke={idx % 2 === 0 ? '#D9FF00' : '#00F0FF'}
                strokeOpacity="0.35"
                strokeWidth="2.5"
                strokeDasharray="118 46"
              />
              <circle cx={cx} cy={cy} r="20" fill="#171C28" stroke="#39445C" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="14" fill="#0D111A" />
              <g transform={`rotate(${angle} ${cx} ${cy})`}>
                <rect
                  x={cx - 1.5}
                  y={cy - 17}
                  width="3"
                  height="9"
                  rx="1"
                  fill={idx % 2 === 0 ? '#D9FF00' : '#00F0FF'}
                />
              </g>
            </g>
          );
        })}

        {/* Step Sequencer Tactile Pads */}
        {pads.map((idx) => {
          const col = idx % 8;
          const row = Math.floor(idx / 8);
          const x = 118 + col * 72;
          const y = 304 + row * 48;
          const isLime = idx === 0 || idx === 3 || idx === 9 || idx === 13;
          const isCyan = idx === 5 || idx === 7 || idx === 11;
          const stroke = isLime ? '#D9FF00' : isCyan ? '#00F0FF' : '#293246';
          const fill = isLime
            ? 'rgba(217, 255, 0, 0.22)'
            : isCyan
              ? 'rgba(0, 240, 255, 0.18)'
              : '#131824';

          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width="58"
                height="34"
                rx="4"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.5"
              />
              <rect
                x={x + 8}
                y={y + 8}
                width="14"
                height="3"
                rx="1"
                fill={isLime ? '#D9FF00' : isCyan ? '#00F0FF' : '#3A4661'}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function SolarisPrismArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#06070C] transition-transform duration-700 group-hover:scale-[1.03]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,240,255,0.22),transparent_52%),radial-gradient(circle_at_68%_65%,rgba(217,255,0,0.14),transparent_44%)]"
      />
      <svg
        viewBox="0 0 800 500"
        className="relative h-full w-full"
        role="img"
        aria-label="Escultura 3D cromática e identidad visual SOLARIS BIOTECH"
      >
        <defs>
          <linearGradient id="chromeTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2F6FF" stopOpacity="0.92" />
            <stop offset="40%" stopColor="#00F0FF" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#0C1420" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="chromeSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B2838" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#0A1019" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#D9FF00" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="laserEdge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="50%" stopColor="#F2F4F8" />
            <stop offset="100%" stopColor="#D9FF00" />
          </linearGradient>
        </defs>

        {/* Orbital Reticles */}
        <circle
          cx="400"
          cy="250"
          r="186"
          fill="none"
          stroke="rgba(0,240,255,0.18)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle cx="400" cy="250" r="142" fill="none" stroke="rgba(217,255,0,0.18)" strokeWidth="1" />
        <ellipse
          cx="400"
          cy="250"
          rx="235"
          ry="74"
          transform="rotate(-22 400 250)"
          fill="none"
          stroke="url(#laserEdge)"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />

        {/* Faceted 3D Monolith Prism */}
        <polygon
          points="400,66 530,185 400,262 270,185"
          fill="url(#chromeTop)"
          stroke="#00F0FF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <polygon
          points="270,185 400,262 400,434 295,328"
          fill="url(#chromeSide)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <polygon
          points="530,185 400,262 400,434 505,328"
          fill="#0C111B"
          stroke="#D9FF00"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Inner Core Refraction */}
        <polygon
          points="400,136 462,216 400,322 338,216"
          fill="rgba(0,240,255,0.14)"
          stroke="#F2F4F8"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <line x1="400" y1="66" x2="400" y2="434" stroke="#F2F4F8" strokeOpacity="0.38" strokeWidth="1" />

        {/* Caustic Light Beams */}
        <polygon points="400,250 115,372 155,404" fill="rgba(0,240,255,0.12)" />
        <polygon points="400,250 690,140 658,108" fill="rgba(217,255,0,0.1)" />

        {/* Technical Corner Crosshairs */}
        <path d="M96 90 H124 M110 76 V104" stroke="#00F0FF" strokeOpacity="0.5" strokeWidth="1.2" />
        <path d="M676 404 H704 M690 390 V418" stroke="#D9FF00" strokeOpacity="0.5" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  if (project.id === 'kinetic-synth') {
    return <KineticSynthArtwork />;
  }

  return <SolarisPrismArtwork />;
}
