export type ProjectCategory =
  | 'TODOS'
  | 'UI/UX & OS'
  | 'DIRECCIÓN DE ARTE'
  | 'PRODUCTO'
  | 'BRANDING 3D';

export interface ProjectCase {
  id: string;
  code: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'TODOS'>;
  accent: 'lime' | 'cyan' | 'crimson';
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
}

export interface ServiceModule {
  code: string;
  title: string;
  description: string;
  stack: string[];
  accent: 'lime' | 'cyan' | 'crimson';
}

export interface TimelineEntry {
  period: string;
  role: string;
  studio: string;
  location: string;
  highlight: string;
}

export interface DesignerProfile {
  name: string;
  alias: string;
  nodeCode: string;
  role: string;
  headlineTop: string;
  headlineAccent: string;
  headlineBottom: string;
  tagline: string;
  bio: string;
  availability: string;
  location: string;
  timezone: string;
  email: string;
  portrait: string;
  stats: { value: string; label: string }[];
  socials: { label: string; handle: string; url: string }[];
  marqueeItems: string[];
}

/**
 * Configuracion central del portafolio.
 * Cambia estos datos para personalizar nombre, bio, proyectos y enlaces antes de desplegar.
 */
export const DESIGNER_PROFILE: DesignerProfile = {
  name: 'Gabriela Gatez',
  alias: 'GATEZ-09',
  nodeCode: 'NODE // G.GATEZ_26',
  role: 'Directora de Arte Digital · UI/UX · Sistemas Interactivos',
  headlineTop: 'DISEÑO INTERFACES',
  headlineAccent: 'DE ALTA TENSIÓN',
  headlineBottom: 'PARA EL FUTURO PRÓXIMO.',
  tagline:
    'Construyo productos digitales, direcciones de arte ciber-editoriales e identidades visuales con precisión industrial y carácter magnético.',
  bio: 'Soy Gabriela Gatez (GATEZ-09), diseñadora multidisciplinaria especializada en traducir tecnología compleja en experiencias memorables. Combino sistemas de diseño escalables, tipografía cinética y estética ciberpunk de alto contraste para estudios, startups de IA, moda técnica y marcas culturales.',
  availability: 'DISPONIBLE Q1–Q2',
  location: 'MADRID / CDMX · REMOTO',
  timezone: 'UTC-5 / CET',
  email: 'hola@gabrielagatez.studio',
  portrait: './images/gabriela-gatez.jpg',
  stats: [
    { value: '06+', label: 'Años diseñando producto & arte' },
    { value: '34', label: 'Lanzamientos globales' },
    { value: '04x', label: 'Menciones Awwwards / FWA' },
  ],
  socials: [
    { label: 'Behance', handle: '@gatez09.studio', url: 'https://www.behance.net' },
    { label: 'Instagram', handle: '@gabrielagatez.art', url: 'https://www.instagram.com' },
    { label: 'LinkedIn', handle: '/in/gabrielagatez-ux', url: 'https://www.linkedin.com' },
    { label: 'Read.cv', handle: 'cv/ggatez', url: 'https://read.cv' },
  ],
  marqueeItems: [
    'UI/UX FUTURISTA',
    'DIRECCIÓN DE ARTE',
    'DESIGN SYSTEMS',
    'IDENTIDAD 3D',
    'WEBGL & MOTION',
    'INTERFACES ESPACIALES',
    'MODA & TECHWEAR',
  ],
};

export const PROJECTS: ProjectCase[] = [
  {
    id: 'neural-os',
    code: 'CASE_01 // SYS.AR',
    title: 'NEURAL//OS 4.0',
    client: 'Kestrel Spatial Labs',
    year: '2026',
    category: 'UI/UX & OS',
    accent: 'cyan',
    image: './images/project-neural-ui.jpg',
    summary:
      'Sistema operativo espacial y HUD biométrico diseñado para visores AR industriales de baja latencia.',
    challenge:
      'Los operadores necesitaban leer telemetría crítica en entornos oscuros sin fatiga visual ni saturación de elementos flotantes.',
    solution:
      'Arquitectura modular de cristal esmerilado con jerarquía cromática estricta (obsidiana + cian señal + lima de alerta) y micro-animaciones guiadas por mirada.',
    deliverables: [
      'Design System Espacial',
      'Prototipos interactivos 60fps',
      'Guía de ergonomía visual',
      'Biblioteca de iconos vectoriales',
    ],
    metrics: [
      { label: 'Velocidad de lectura', value: '-42%' },
      { label: 'Módulos UI', value: '140+' },
      { label: 'Adopción piloto', value: '96%' },
    ],
  },
  {
    id: 'kuro-protocol',
    code: 'CASE_02 // EDITORIAL',
    title: 'KURO PROTOCOL',
    client: 'Kuro Apparel Tokyo',
    year: '2025',
    category: 'DIRECCIÓN DE ARTE',
    accent: 'crimson',
    image: './images/project-kuro-fashion.jpg',
    summary:
      'Dirección de arte digital y flagship e-commerce para una colección cápsula femenina de techwear modular.',
    challenge:
      'Romper la rigidez de las tiendas tradicionales de moda y transmitir la sensación táctil y arquitectónica de cada prenda técnica.',
    solution:
      'Lookbook interactivo en capítulos secuenciales, transiciones por recorte biselado, iluminación láser carmesí y fichas de producto tipo dossier técnico.',
    deliverables: [
      'Dirección de Arte & Casting Visual',
      'E-commerce Flagship UX/UI',
      'Sistema tipográfico editorial',
      'Kit social de lanzamiento',
    ],
    metrics: [
      { label: 'Conversión drop', value: '+185%' },
      { label: 'Tiempo en página', value: '04m 18s' },
      { label: 'Sold-out cápsula', value: '48 hrs' },
    ],
  },
  {
    id: 'kinetic-synth',
    code: 'CASE_03 // HARDWARE',
    title: 'KINETIC SYNTH X1',
    client: 'Vortex Audio Instruments',
    year: '2025',
    category: 'PRODUCTO',
    accent: 'lime',
    image: '',
    summary:
      'Interfaz embebida OLED, mapeo táctil de hardware y compañero WebMIDI para sintetizador modular ciber-acústico.',
    challenge:
      'Unificar la experiencia física de 24 potenciómetros con un visor digital compacto legible tanto en estudio como en directo.',
    solution:
      'Visualizador de espectros de alto contraste en lima ácido y cian, navegación por capas sin menús profundos y sincronización instantánea en navegador.',
    deliverables: [
      'UI Embebida de Hardware',
      'App WebMIDI React',
      'Iconografía acústica custom',
      'Testing con productoras musicales',
    ],
    metrics: [
      { label: 'Latencia visual', value: '< 4 ms' },
      { label: 'Controles mapeados', value: '24 ch' },
      { label: 'Satisfacción beta', value: '4.9 / 5' },
    ],
  },
  {
    id: 'solaris-biotech',
    code: 'CASE_04 // IDENTITY',
    title: 'SOLARIS BIOTECH',
    client: 'Solaris Bio-Interfaces',
    year: '2024',
    category: 'BRANDING 3D',
    accent: 'cyan',
    image: '',
    summary:
      'Rebranding integral, esculturas digitales 3D y sistema visual vivo para una firma de fotónica aplicada.',
    challenge:
      'Alejar a una empresa deep-tech de los clichés médicos genéricos y posicionarla en una liga vanguardista y aspiracional.',
    solution:
      'Identidad basada en refracciones de cromo líquido y vidrio ahumado, sistema reticular suizo con cortes ciberpunk y manual interactivo.',
    deliverables: [
      'Identidad Visual & Logotipo',
      'Esculturas & Renders 3D',
      'Motion Guidelines',
      'Web Corporativa Conceptual',
    ],
    metrics: [
      { label: 'Ronda Serie A', value: '$14M' },
      { label: 'Piezas de marca', value: '60+' },
      { label: 'Prensa diseño', value: '8 medios' },
    ],
  },
];

export const SERVICES: ServiceModule[] = [
  {
    code: 'MOD_01',
    title: 'Producto Digital & UI Futurista',
    description:
      'Interfaces web y apps con arquitectura de información impecable, micro-interacciones fluidas y estética oscura de alto contraste.',
    stack: ['Figma', 'Design Systems', 'Prototipado', 'HUD UX'],
    accent: 'lime',
  },
  {
    code: 'MOD_02',
    title: 'Dirección de Arte & Campañas',
    description:
      'Conceptos visuales completos para lanzamientos culturales, editoriales de moda técnica, música electrónica y marcas tecnológicas.',
    stack: ['Art Direction', 'Lookbooks', 'Key Visuals', 'Styling Digital'],
    accent: 'crimson',
  },
  {
    code: 'MOD_03',
    title: 'Identidad Visual & 3D Motion',
    description:
      'Marcas con carácter propio: sistemas tipográficos modulares, piezas 3D en cromo/vidrio y activos listos para web y redes.',
    stack: ['Branding', 'Blender / 3D', 'Kinetic Type', 'Motion Kit'],
    accent: 'cyan',
  },
  {
    code: 'MOD_04',
    title: 'Frontend Creativo & Web Interactiva',
    description:
      'Acompaño la implementación hasta producción para que cada corte, transición y tipografía se sienta exacta en el navegador.',
    stack: ['React / TypeScript', 'Tailwind CSS', 'WebGL / Shaders', 'Performance'],
    accent: 'lime',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2024 — PRESENTE',
    role: 'Directora de Arte & Product Designer Independiente',
    studio: 'GATEZ-09 Studio',
    location: 'Remoto Global',
    highlight:
      'Lidero proyectos de identidad, producto digital y dirección visual para clientes en Europa, LATAM y Japón.',
  },
  {
    period: '2022 — 2024',
    role: 'Senior UI/UX & Motion Designer',
    studio: 'Hyperion Interactive',
    location: 'Madrid',
    highlight:
      'Diseñé sistemas de diseño multi-plataforma, interfaces espaciales y flagships interactivas premiadas.',
  },
  {
    period: '2020 — 2022',
    role: 'Diseñadora Visual & Branding',
    studio: 'Néon Lab Collective',
    location: 'Ciudad de México',
    highlight:
      'Identidades visuales, portadas sonoras, campañas 3D y dirección estética para escena independiente y tech.',
  },
];
