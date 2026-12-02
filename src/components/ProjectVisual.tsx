import type { ProjectCase } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectCase;
  className?: string;
}

function KineticSynthArtwork() {
  const waveBars = [
    22, 48, 34, 72, 92, 54, 80, 38, 66, 98, 76, 44, 84, 58, 90, 42, 68, 52, 82, 36, 62, 74, 40, 28,
  ];
  const knobs = [0, 1, 2, 3, 4, 5];
  const pads = Array.from({ length: 16 }, (_, idx) => idx);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0D] p-4">
      <svg
        viewBox="0 0 800 500"
        className="h-full w-full"
        role="img"
        aria-label="Ilustración técnica de sintetizador modular KINETIC SYNTH X1"
      >
        <defs>
          <linearGradient id="synthChassis" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B1B20" />
            <stop offset="100%" stopColor="#0C0C0F" />
          </linearGradient>
        </defs>

        <rect
          x="76"
          y="66"
          width="648"
          height="368"
          rx="6"
          fill="url(#synthChassis)"
          stroke="rgba(243,243,239,0.16)"
          strokeWidth="1.5"
        />
        <rect
          x="94"
          y="84"
          width="612"
          height="332"
          rx="4"
          fill="#0E0E12"
          stroke="rgba(243,243,239,0.08)"
          strokeWidth="1"
        />

        <rect x="118" y="102" width="12" height="10" fill="#D9FF00" />
        <rect x="138" y="105" width="96" height="4" fill="#32333A" />
        <circle cx="672" cy="107" r="3.5" fill="#D9FF00" />
        <circle cx="654" cy="107" r="3.5" fill="#4B4D57" />

        <rect
          x="118"
          y="130"
          width="340"
          height="146"
          rx="4"
          fill="#070709"
          stroke="rgba(243,243,239,0.22)"
          strokeWidth="1.2"
        />
        <line
          x1="118"
          y1="203"
          x2="458"
          y2="203"
          stroke="rgba(243,243,239,0.09)"
          strokeDasharray="4 4"
        />
        <line
          x1="288"
          y1="130"
          x2="288"
          y2="276"
          stroke="rgba(243,243,239,0.09)"
          strokeDasharray="4 4"
        />

        {waveBars.map((val, idx) => {
          const x = 136 + idx * 13;
          const height = val * 0.92;
          const y = 252 - height;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="6.5"
              height={height}
              rx="1"
              fill={idx % 4 === 0 ? '#D9FF00' : '#F3F3EF'}
              fillOpacity={idx % 4 === 0 ? 0.95 : 0.45}
            />
          );
        })}

        <path
          d="M126 184 C162 140, 198 228, 240 164 C282 108, 322 224, 368 156 C400 118, 428 190, 450 166"
          fill="none"
          stroke="#D9FF00"
          strokeWidth="2"
        />

        {knobs.map((idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const cx = 518 + col * 80;
          const cy = 160 + row * 82;
          const angle = -135 + idx * 45;
          const highlight = idx === 1 || idx === 4;
          return (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="25"
                fill="none"
                stroke={highlight ? '#D9FF00' : 'rgba(243,243,239,0.22)'}
                strokeWidth="2"
                strokeDasharray="114 44"
              />
              <circle cx={cx} cy={cy} r="19" fill="#17171C" stroke="#34353D" strokeWidth="1.2" />
              <g transform={`rotate(${angle} ${cx} ${cy})`}>
                <rect
                  x={cx - 1.5}
                  y={cy - 16}
                  width="3"
                  height="9"
                  rx="1"
                  fill={highlight ? '#D9FF00' : '#F3F3EF'}
                />
              </g>
            </g>
          );
        })}

        {pads.map((idx) => {
          const col = idx % 8;
          const row = Math.floor(idx / 8);
          const x = 118 + col * 72;
          const y = 304 + row * 48;
          const isAccent = idx === 0 || idx === 3 || idx === 9 || idx === 13;
          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width="58"
                height="34"
                rx="3"
                fill={isAccent ? 'rgba(217, 255, 0, 0.14)' : '#141418'}
                stroke={isAccent ? '#D9FF00' : 'rgba(243,243,239,0.14)'}
                strokeWidth="1.2"
              />
              <rect
                x={x + 8}
                y={y + 8}
                width="14"
                height="2.5"
                fill={isAccent ? '#D9FF00' : '#4B4D57'}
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
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0D]">
      <svg
        viewBox="0 0 800 500"
        className="h-full w-full"
        role="img"
        aria-label="Escultura 3D minimalista para SOLARIS BIOTECH"
      >
        <defs>
          <linearGradient id="prismLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3F3EF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#9EA2AC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#141418" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="prismDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#23242B" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>

        <circle
          cx="400"
          cy="250"
          r="184"
          fill="none"
          stroke="rgba(243,243,239,0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle cx="400" cy="250" r="136" fill="none" stroke="rgba(197,210,255,0.3)" strokeWidth="1" />
        <ellipse
          cx="400"
          cy="250"
          rx="232"
          ry="72"
          transform="rotate(-22 400 250)"
          fill="none"
          stroke="rgba(243,243,239,0.35)"
          strokeWidth="1.2"
        />

        <polygon
          points="400,66 530,185 400,262 270,185"
          fill="url(#prismLight)"
          stroke="#F3F3EF"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <polygon
          points="270,185 400,262 400,434 295,328"
          fill="url(#prismDark)"
          stroke="rgba(243,243,239,0.2)"
          strokeWidth="1.2"
        />
        <polygon
          points="530,185 400,262 400,434 505,328"
          fill="#0E0E12"
          stroke="#C5D2FF"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />

        <polygon
          points="400,136 462,216 400,322 338,216"
          fill="rgba(197,210,255,0.12)"
          stroke="#F3F3EF"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <line x1="400" y1="66" x2="400" y2="434" stroke="#F3F3EF" strokeOpacity="0.3" strokeWidth="1" />

        <path d="M96 90 H120 M108 78 V102" stroke="rgba(243,243,239,0.35)" strokeWidth="1" />
        <path d="M680 404 H704 M692 392 V416" stroke="#C5D2FF" strokeOpacity="0.7" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  if (project.id === 'kinetic-synth') {
    return <KineticSynthArtwork />;
  }

  return <SolarisPrismArtwork />;
}
