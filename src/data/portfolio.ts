export type ProjectCategory =
  | 'TODOS'
  | 'UI/UX & OS'
  | 'DIRECCIÓN DE ARTE'
  | 'PRODUCTO'
  | 'BRANDING 3D';

export interface SceneAtmosphere {
  inkAccent: string;
  inkAccentBg: string;
  inkAccentOnBg: string;
  inkGlow: string;
  paperAccent: string;
  paperAccentBg: string;
  paperAccentOnBg: string;
  paperGlow: string;
}

export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'TODOS'>;
  atmosphere: SceneAtmosphere;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
}

export interface DisciplineItem {
  index: string;
  title: string;
  detail: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  studio: string;
  location: string;
}

export interface DesignerProfile {
  name: string;
  role: string;
  location: string;
  availability: string;
  tagline: string;
  bio: string;
  email: string;
  portrait: string;
  portraitCaption: string;
  socials: { label: string; url: string }[];
}

export const DEFAULT_ATMOSPHERE: SceneAtmosphere = {
  inkAccent: '#D4F83D',
  inkAccentBg: '#D4F83D',
  inkAccentOnBg: '#0A0B0E',
  inkGlow: 'rgba(212, 248, 61, 0.065)',
  paperAccent: '#445A00',
  paperAccentBg: '#D4F83D',
  paperAccentOnBg: '#141518',
  paperGlow: 'rgba(186, 222, 28, 0.18)',
};

/**
 * Configuracion central del portafolio.
 * Edita este archivo para personalizar perfil, proyectos y enlaces.
 */
export const DESIGNER_PROFILE: DesignerProfile = {
  name: 'Gabriela Gatez',
  role: 'Directora de Arte & Product Designer',
  location: 'Madrid / CDMX',
  availability: 'Disponible para proyectos',
  tagline:
    'Diseño interfaces digitales, sistemas de marca y dirección visual donde el rigor editorial se encuentra con una estética futurista precisa.',
  bio: 'Soy Gabriela Gatez, diseñadora multidisciplinaria enfocada en producto digital, identidad visual y dirección de arte. Trabajo con estudios, startups tecnológicas y marcas culturales para convertir ideas complejas en piezas claras, memorables y técnicamente impecables.',
  email: 'hola@gabrielagatez.studio',
  portrait: './images/gabriela-gatez.jpg',
  portraitCaption: 'Gabriela Gatez — Retrato temporal',
  socials: [
    { label: 'Behance', url: 'https://www.behance.net' },
    { label: 'Instagram', url: 'https://www.instagram.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com' },
    { label: 'Read.cv', url: 'https://read.cv' },
  ],
};

export const PROJECTS: ProjectCase[] = [
  {
    id: 'neural-os',
    index: '01',
    title: 'NEURAL//OS 4.0',
    client: 'Kestrel Spatial Labs',
    year: '2026',
    category: 'UI/UX & OS',
    atmosphere: {
      inkAccent: '#48E5FF',
      inkAccentBg: '#48E5FF',
      inkAccentOnBg: '#0A0B0E',
      inkGlow: 'rgba(72, 229, 255, 0.11)',
      paperAccent: '#006878',
      paperAccentBg: '#007C8F',
      paperAccentOnBg: '#F4F2EC',
      paperGlow: 'rgba(0, 148, 172, 0.14)',
    },
    image: './images/project-neural-ui.jpg',
    summary:
      'Sistema operativo espacial y telemetría biométrica para visores AR de baja latencia.',
    challenge:
      'Los operadores necesitaban interpretar datos críticos en entornos oscuros sin fatiga visual ni saturación en pantalla.',
    solution:
      'Arquitectura modular de cristal oscuro con jerarquía cromática estricta y micro-transiciones guiadas por enfoque.',
    deliverables: [
      'Design System Espacial',
      'Prototipos interactivos',
      'Guía de ergonomía visual',
      'Iconografía vectorial',
    ],
    metrics: [
      { label: 'Velocidad de lectura', value: '-42%' },
      { label: 'Módulos UI', value: '140+' },
      { label: 'Adopción piloto', value: '96%' },
    ],
  },
  {
    id: 'kuro-protocol',
    index: '02',
    title: 'KURO PROTOCOL',
    client: 'Kuro Apparel Tokyo',
    year: '2025',
    category: 'DIRECCIÓN DE ARTE',
    atmosphere: {
      inkAccent: '#FF5484',
      inkAccentBg: '#FF5484',
      inkAccentOnBg: '#0A0B0E',
      inkGlow: 'rgba(255, 84, 132, 0.11)',
      paperAccent: '#B51745',
      paperAccentBg: '#B51745',
      paperAccentOnBg: '#F4F2EC',
      paperGlow: 'rgba(195, 30, 78, 0.12)',
    },
    image: './images/project-kuro-fashion.jpg',
    summary:
      'Dirección de arte y tienda flagship editorial para colección cápsula femenina de techwear.',
    challenge:
      'Romper la rigidez del e-commerce tradicional y transmitir el volumen y materialidad técnica de cada prenda.',
    solution:
      'Lookbook secuencial por capítulos, fotografía arquitectónica de alto contraste y fichas minimalistas.',
    deliverables: [
      'Dirección de Arte',
      'E-commerce UX/UI',
      'Sistema tipográfico',
      'Kit de lanzamiento',
    ],
    metrics: [
      { label: 'Conversión drop', value: '+185%' },
      { label: 'Tiempo medio', value: '04m 18s' },
      { label: 'Sold-out cápsula', value: '48 hrs' },
    ],
  },
  {
    id: 'kinetic-synth',
    index: '03',
    title: 'KINETIC SYNTH X1',
    client: 'Vortex Audio',
    year: '2025',
    category: 'PRODUCTO',
    atmosphere: {
      inkAccent: '#D4F83D',
      inkAccentBg: '#D4F83D',
      inkAccentOnBg: '#0A0B0E',
      inkGlow: 'rgba(212, 248, 61, 0.1)',
      paperAccent: '#445A00',
      paperAccentBg: '#D4F83D',
      paperAccentOnBg: '#141518',
      paperGlow: 'rgba(176, 212, 22, 0.18)',
    },
    image: '',
    summary:
      'Interfaz OLED embebida y compañero WebMIDI para sintetizador modular de escritorio.',
    challenge:
      'Sincronizar 24 controles físicos con una pantalla compacta legible tanto en estudio como en vivo.',
    solution:
      'Visualizador espectral de alto contraste, navegación plana sin menús ocultos y respuesta instantánea.',
    deliverables: [
      'UI Embebida Hardware',
      'Web App WebMIDI',
      'Iconografía acústica',
      'Testing con artistas',
    ],
    metrics: [
      { label: 'Latencia visual', value: '< 4 ms' },
      { label: 'Controles mapeados', value: '24 ch' },
      { label: 'Valoración beta', value: '4.9 / 5' },
    ],
  },
  {
    id: 'solaris-biotech',
    index: '04',
    title: 'SOLARIS BIOTECH',
    client: 'Solaris Bio-Interfaces',
    year: '2024',
    category: 'BRANDING 3D',
    atmosphere: {
      inkAccent: '#C5D2FF',
      inkAccentBg: '#C5D2FF',
      inkAccentOnBg: '#0A0B0E',
      inkGlow: 'rgba(197, 210, 255, 0.11)',
      paperAccent: '#2D3E78',
      paperAccentBg: '#2D3E78',
      paperAccentOnBg: '#F4F2EC',
      paperGlow: 'rgba(65, 92, 175, 0.12)',
    },
    image: '',
    summary:
      'Rebranding integral, esculturas digitales 3D y sistema visual para firma de fotónica aplicada.',
    challenge:
      'Alejar una compañía deep-tech de la estética clínica genérica y posicionarla en una liga vanguardista.',
    solution:
      'Identidad basada en refracciones monocromas, grilla suiza estricta y manual vivo para producto y prensa.',
    deliverables: [
      'Identidad & Logotipo',
      'Dirección 3D',
      'Motion Guidelines',
      'Web Conceptual',
    ],
    metrics: [
      { label: 'Ronda Serie A', value: '$14M' },
      { label: 'Activos de marca', value: '60+' },
      { label: 'Prensa diseño', value: '8 medios' },
    ],
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: '01',
    title: 'Producto Digital & Design Systems',
    detail: 'Arquitectura UI/UX, sistemas escalables en Figma e interfaces web claras.',
  },
  {
    index: '02',
    title: 'Dirección de Arte & Editorial',
    detail: 'Concepto visual, lookbooks, key visuals y campañas de alto contraste.',
  },
  {
    index: '03',
    title: 'Identidad Visual & 3D',
    detail: 'Sistemas gráficos modulares, tipografía cinética y renders de producto.',
  },
  {
    index: '04',
    title: 'Prototipado & Frontend Creativo',
    detail: 'Acompañamiento hasta producción con foco en ritmo, escala y micro-interacción.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2024 — PRESENTE',
    role: 'Directora de Arte & Product Designer Independiente',
    studio: 'Studio Gabriela Gatez',
    location: 'Remoto',
  },
  {
    period: '2022 — 2024',
    role: 'Senior UI/UX & Motion Designer',
    studio: 'Hyperion Interactive',
    location: 'Madrid',
  },
  {
    period: '2020 — 2022',
    role: 'Diseñadora Visual & Branding',
    studio: 'Néon Lab Collective',
    location: 'Ciudad de México',
  },
];

export const TOOLKIT = [
  'Figma',
  'Blender / 3D',
  'After Effects',
  'React & TypeScript',
  'Tailwind CSS',
  'WebGL / Shaders',
];
