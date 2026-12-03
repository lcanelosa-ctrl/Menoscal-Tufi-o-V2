import { ArchitecturalProject, DirectoryMeta, PageView, ProjectCategory } from '../types';

export const HERO_IMAGE = {
  url: '/images/hero.jpg',
  alt: 'Obra arquitectónica en voladizo de concreto y madera diseñada por Menoscal Tufiño Proyectos',
};

export const DIRECTORY_META: Record<Exclude<PageView, 'landing'>, DirectoryMeta> = {
  all: {
    view: 'all',
    kicker: 'Portafolio Completo',
    title: 'Todos los Proyectos',
    filterLabel: 'Todos los Proyectos',
    documentTitle: 'Todos los Proyectos — Menoscal Tufiño Proyectos',
  },
  buildings: {
    view: 'buildings',
    category: 'building',
    kicker: 'Directorio de Edificios',
    title: 'Edificios y Torres',
    filterLabel: 'Edificios',
    documentTitle: 'Edificios — Menoscal Tufiño Proyectos',
  },
  houses: {
    view: 'houses',
    category: 'house',
    kicker: 'Directorio Residencial',
    title: 'Casas Privadas',
    filterLabel: 'Casas',
    documentTitle: 'Casas Privadas — Menoscal Tufiño Proyectos',
  },
  malls: {
    view: 'malls',
    category: 'mall',
    kicker: 'Directorio Comercial',
    title: 'Centros Comerciales',
    filterLabel: 'Centros Comerciales',
    documentTitle: 'Centros Comerciales — Menoscal Tufiño Proyectos',
  },
  civic: {
    view: 'civic',
    category: 'civic',
    kicker: 'Directorio Público',
    title: 'Cívico y Urbano',
    filterLabel: 'Cívico y Urbano',
    documentTitle: 'Cívico y Urbano — Menoscal Tufiño Proyectos',
  },
};

export const PROJECTS: ArchitecturalProject[] = [
  // Featured Building 1
  {
    id: 'torre-veranda-norte',
    category: 'building',
    categoryLabel: 'Edificio',
    subCategoryLabel: 'Corporativo',
    title: 'Torre Veranda Norte',
    year: '2025',
    area: '14,200 m²',
    scaleAndStatus: '14 Pisos · Construido',
    description: 'Parasoles verticales de concreto y terrazas ajardinadas en altura.',
    directoryDescription: 'Parteluces verticales de hormigón y terrazas ajardinadas en altura.',
    imageUrl:
      '/images/torre-veranda-norte.jpg',
    imageAlt: 'Edificio corporativo Torre Veranda Norte con terrazas ajardinadas',
    featured: true,
    location: 'Distrito Financiero Norte',
    structuralSystem: 'Pórticos de hormigón postensado con núcleo rígido excéntrico',
    materials: 'Hormigón visto pigmentado, vidrio bajo emisivo y vegetación nativa',
    architecturalNote:
      'Los parteluces perimetrales calibran la radiación solar directa durante todo el día mientras las terrazas escalonadas introducen microclimas vegetales cada tres niveles.',
  },
  // Featured House 1
  {
    id: 'casa-mirador-del-valle',
    category: 'house',
    categoryLabel: 'Casa',
    subCategoryLabel: 'Casa con Patio',
    title: 'Casa Mirador del Valle',
    year: '2025',
    area: '485 m²',
    scaleAndStatus: '2 Niveles · Construida',
    description: 'Volúmenes de concreto visto en torno a un jardín sombreado.',
    directoryDescription: 'Volúmenes de hormigón visto alrededor de un patio ajardinado.',
    imageUrl:
      '/images/casa-mirador-del-valle.jpg',
    imageAlt: 'Residencia privada minimalista de concreto y vidrio Casa Mirador del Valle',
    featured: true,
    location: 'Laderas del Valle Oriental',
    structuralSystem: 'Muros portantes de hormigón armado y losas nervadas en voladizo',
    materials: 'Concreto arquitectónico, carpintería de aluminio anodizado y teca natural',
    architecturalNote:
      'Dos pabellones paralelos articulan las zonas sociales e íntimas alrededor de un patio central que actúa como regulador térmico por ventilación cruzada.',
  },
  // Featured Mall 1
  {
    id: 'paseo-comercial-jardines',
    category: 'mall',
    categoryLabel: 'Centro Comercial',
    subCategoryLabel: 'Paseo Abierto',
    title: 'Paseo Comercial Jardines',
    year: '2025',
    area: '38,600 m²',
    scaleAndStatus: '3 Niveles · Construido',
    description: 'Cubierta de madera y acero de gran luz sobre paseos ajardinados.',
    directoryDescription: 'Cubierta de acero y madera de grandes luces sobre senderos ajardinados.',
    imageUrl:
      '/images/paseo-comercial-jardines.jpg',
    imageAlt: 'Centro comercial al aire libre Paseo Comercial Jardines con cubierta de madera',
    featured: true,
    location: 'Avenida Jardines del Sur',
    structuralSystem: 'Cerchas híbridas de acero estructural y madera laminada encolada',
    materials: 'Madera laminada, acero galvanizado, piedra volcánica y jardines xerófitos',
    architecturalNote:
      'Una gran pérgola continua protege los recorridos peatonales de la lluvia y el sol intenso, eliminando la climatización artificial en todas las circulaciones.',
  },
  // Featured Civic 1
  {
    id: 'centro-cultural-alameda',
    category: 'civic',
    categoryLabel: 'Cívico y Urbano',
    subCategoryLabel: 'Pabellón Cultural',
    title: 'Centro Cultural Alameda',
    year: '2025',
    area: '6,400 m²',
    scaleAndStatus: 'Plaza Pública · Construido',
    description: 'Columnata de travertino, salas de exposición y plaza con espejo de agua.',
    directoryDescription: 'Columnata de travertino, salas de exposición y plaza de agua.',
    imageUrl:
      '/images/centro-cultural-alameda.jpg',
    imageAlt: 'Pabellón cívico con columnata de travertino Centro Cultural Alameda',
    featured: true,
    location: 'Parque Histórico La Alameda',
    structuralSystem: 'Columnata perimetral de hormigón revestido y vigas de gran canto',
    materials: 'Travertino apomazado, vidrio acústico y bronce envejecido',
    architecturalNote:
      'El pórtico continuo extiende el espacio público de la plaza hacia el vestíbulo expositivo, disolviendo el límite entre la calle y las galerías interiores.',
  },
  // Building 2
  {
    id: 'edificio-mirador-central',
    category: 'building',
    categoryLabel: 'Edificio',
    subCategoryLabel: 'Residencial',
    title: 'Edificio Mirador Central',
    year: '2024',
    area: '8,650 m²',
    scaleAndStatus: '8 Pisos · Construido',
    description: 'Balcones en voladizo de concreto blanco con cielorrasos de madera.',
    directoryDescription: 'Balcones en voladizo de hormigón blanco con cielos de madera.',
    imageUrl:
      '/images/edificio-mirador-central.jpg',
    imageAlt: 'Edificio residencial Edificio Mirador Central con balcones en voladizo',
    featured: false,
    location: 'Corredor Residencial Central',
    structuralSystem: 'Losas planas postensadas con voladizos perimetrales continuos',
    materials: 'Hormigón blanco visto, madera de cedro tratada y barandales de vidrio',
    architecturalNote:
      'Cada unidad habitacional cuenta con una terraza profunda orientada hacia el parque central, logrando privacidad visual mediante el desfase rítmico de los cantos.',
  },
  // House 2
  {
    id: 'casa-lomas-verdes',
    category: 'house',
    categoryLabel: 'Casa',
    subCategoryLabel: 'Villa en Ladera',
    title: 'Casa Lomas Verdes',
    year: '2024',
    area: '620 m²',
    scaleAndStatus: '3 Niveles · Construida',
    description: 'Losas en voladizo de concreto blanco escalonadas sobre la pendiente.',
    directoryDescription: 'Losas blancas en voladizo escalonadas con la pendiente.',
    imageUrl:
      '/images/casa-lomas-verdes.jpg',
    imageAlt: 'Residencia en ladera Casa Lomas Verdes de hormigón blanco en voladizo',
    featured: false,
    location: 'Colinas de Lomas Verdes',
    structuralSystem: 'Estructura mixta de acero embebido y muros de contención anclados',
    materials: 'Hormigón blanco, piedra natural de cantera y pisos de roble europeo',
    architecturalNote:
      'La vivienda desciende junto a la topografía natural en tres terrazas programáticas que preservan el arbolado existente y enmarcan vistas panorámicas.',
  },
  // Mall 2
  {
    id: 'galeria-urbana-norte',
    category: 'mall',
    categoryLabel: 'Centro Comercial',
    subCategoryLabel: 'Centro Regional',
    title: 'Galería Urbana Norte',
    year: '2024',
    area: '52,400 m²',
    scaleAndStatus: '4 Niveles · Construido',
    description: 'Atrio vidriado con luz natural, galerías de travertino y arbolado interior.',
    directoryDescription: 'Atrio de vidrio iluminado con galerías de travertino y árboles interiores.',
    imageUrl:
      '/images/galeria-urbana-norte.jpg',
    imageAlt: 'Galería comercial con lucernario Galería Urbana Norte',
    featured: false,
    location: 'Sector Metropolitano Norte',
    structuralSystem: 'Malla espacial metálica sobre columnas arboriformes de acero',
    materials: 'Travertino italiano, vidrio de control solar y jardines interiores',
    architecturalNote:
      'Un atrio longitudinal bañado en luz cenital organiza cuatro niveles comerciales en torno a plazas arboladas de escala cívica.',
  },
  // Civic 2
  {
    id: 'biblioteca-publica-del-parque',
    category: 'civic',
    categoryLabel: 'Cívico y Urbano',
    subCategoryLabel: 'Biblioteca Pública',
    title: 'Biblioteca Pública del Parque',
    year: '2024',
    area: '4,200 m²',
    scaleAndStatus: '3 Niveles · Construido',
    description: 'Celosías de madera y patio de lectura con iluminación natural.',
    directoryDescription: 'Celosías de madera y patio de lectura con luz natural.',
    imageUrl:
      '/images/biblioteca-publica-del-parque.jpg',
    imageAlt: 'Biblioteca de concreto y madera Biblioteca Pública del Parque',
    featured: false,
    location: 'Parque Metropolitano Sur',
    structuralSystem: 'Pórticos de hormigón visto con cubierta acústica de madera',
    materials: 'Hormigón arquitectónico, celosías de guayacán y vidrio difuso',
    architecturalNote:
      'Las celosías filtran la luz directa del poniente para ofrecer condiciones uniformes de lectura en salas abiertas hacia el jardín exterior.',
  },
  // Building 3
  {
    id: 'torre-botanica-sur',
    category: 'building',
    categoryLabel: 'Edificio',
    subCategoryLabel: 'Corporativo',
    title: 'Torre Botánica Sur',
    year: '2026',
    area: '19,400 m²',
    scaleAndStatus: '18 Pisos · En Obra',
    description: 'Fachada bioclimática de vidrio con bandas vegetales verticales.',
    directoryDescription: 'Fachada de vidrio bioclimática con franjas vegetales verticales.',
    imageUrl:
      '/images/torre-botanica-sur.jpg',
    imageAlt: 'Edificio sostenible de oficinas Torre Botánica Sur',
    featured: false,
    location: 'Eje Empresarial Sur',
    structuralSystem: 'Estructura metálica compuesta con losas colaborantes',
    materials: 'Muro cortina de doble piel, jardineras prefabricadas y riego tecnificado',
    architecturalNote:
      'Franjas verticales de vegetación hidropónica recorren toda la altura de la torre, reduciendo la carga térmica de fachada en un 32%.',
  },
  // House 3
  {
    id: 'residencia-del-bosque',
    category: 'house',
    categoryLabel: 'Casa',
    subCategoryLabel: 'Pabellón de Bosque',
    title: 'Residencia del Bosque',
    year: '2026',
    area: '390 m²',
    scaleAndStatus: '1 Nivel · En Obra',
    description: 'Aleros profundos de cedro y basamentos de piedra entre árboles maduros.',
    directoryDescription: 'Aleros profundos de cedro y zócalos de piedra entre árboles.',
    imageUrl:
      '/images/residencia-del-bosque.jpg',
    imageAlt: 'Pabellón de madera y piedra Residencia del Bosque',
    featured: false,
    location: 'Reserva Forestal Los Pinos',
    structuralSystem: 'Zócalo de mampostería de piedra y vigas vistas de cedro laminado',
    materials: 'Piedra andina, madera de cedro, acero negro y paños de cristal templado',
    architecturalNote:
      'Una sola planta horizontal flota ligeramente sobre el terreno boscoso mediante pilotes puntuales para no interferir con las raíces existentes.',
  },
  // Mall 3
  {
    id: 'plaza-del-sol-mercado',
    category: 'mall',
    categoryLabel: 'Centro Comercial',
    subCategoryLabel: 'Plaza Barrial',
    title: 'Plaza del Sol Mercado',
    year: '2026',
    area: '16,200 m²',
    scaleAndStatus: '2 Niveles · En Obra',
    description: 'Columnatas de concreto blanco que enmarcan patios gastronómicos sombreados.',
    directoryDescription: 'Columnatas de hormigón blanco enmarcando patios gastronómicos.',
    imageUrl:
      '/images/plaza-del-sol-mercado.jpg',
    imageAlt: 'Plaza comercial vecinal Plaza del Sol Mercado',
    featured: false,
    location: 'Barrio El Sol',
    structuralSystem: 'Pórticos prefabricados de hormigón blanco de módulo constante',
    materials: 'Hormigón blanco lavado, ladrillo artesanal y pérgolas metálicas',
    architecturalNote:
      'Diseñada como mercado de proximidad con patios de comida al aire libre, puestos artesanales y terrazas comunitarias en segundo nivel.',
  },
  // Civic 3
  {
    id: 'parque-lineal-del-rio',
    category: 'civic',
    categoryLabel: 'Cívico y Urbano',
    subCategoryLabel: 'Plan Maestro Urbano',
    title: 'Parque Lineal del Río',
    year: '2026',
    area: '4.5 ha',
    scaleAndStatus: 'Frente Fluvial · En Obra',
    description: 'Terrazas cívicas esculpidas, pérgolas de sombra y ciclovías.',
    directoryDescription: 'Terrazas cívicas esculpidas, pérgolas de sombra y ciclovías.',
    imageUrl:
      '/images/parque-lineal-del-rio.jpg',
    imageAlt: 'Paseo urbano y terrazas de concreto Parque Lineal del Río',
    featured: false,
    location: 'Ribera del Río Grande',
    structuralSystem: 'Contenciones escalonadas de hormigón drenante y pasarelas metálicas',
    materials: 'Hormigón texturizado, piedra de río, madera teca y vegetación ribereña',
    architecturalNote:
      'Recupera 1.8 kilómetros de borde fluvial mediante terrazas inundables estacionales que conectan cinco barrios con ciclovías y anfiteatros abiertos.',
  },
  // Building 4
  {
    id: 'complejo-corporativo-alborada',
    category: 'building',
    categoryLabel: 'Edificio',
    subCategoryLabel: 'Uso Mixto',
    title: 'Complejo Corporativo Alborada',
    year: '2024',
    area: '11,800 m²',
    scaleAndStatus: '10 Pisos · Construido',
    description: 'Columnata rítmica de concreto sobre plaza comercial en planta baja.',
    directoryDescription: 'Columnata rítmica de hormigón sobre plaza comercial en planta baja.',
    imageUrl:
      '/images/complejo-corporativo-alborada.jpg',
    imageAlt: 'Edificio de uso mixto Complejo Corporativo Alborada',
    featured: false,
    location: 'Avenida La Alborada',
    structuralSystem: 'Pórticos perimetrales de hormigón armado con núcleo central de servicios',
    materials: 'Hormigón gris claro, acero corten en basamento y vidrio laminado',
    architecturalNote:
      'Libera la totalidad de la planta baja con una galería pública continua de doble altura que integra comercios de cercanía con oficinas flexibles.',
  },
  // House 4
  {
    id: 'villa-costa-serena',
    category: 'house',
    categoryLabel: 'Casa',
    subCategoryLabel: 'Casa Costera',
    title: 'Villa Costa Serena',
    year: '2024',
    area: '540 m²',
    scaleAndStatus: '2 Niveles · Construida',
    description: 'Muros de piedra caliza clara, pérgolas sombreadas y espejo de agua.',
    directoryDescription: 'Muros de caliza clara, pérgolas sombreadas y espejo de agua.',
    imageUrl:
      '/images/villa-costa-serena.jpg',
    imageAlt: 'Casa costera de piedra caliza Villa Costa Serena',
    featured: false,
    location: 'Borde Costero Serena',
    structuralSystem: 'Muros de carga revestidos en piedra caliza con losas protegidas',
    materials: 'Piedra caliza marina, madera resistente a la salinidad y bronce marino',
    architecturalNote:
      'La composición resguarda un jardín húmedo de la brisa marina directa mediante muros ciegos hacia el viento y grandes aberturas hacia el espejo de agua.',
  },
  // Mall 4
  {
    id: 'mercado-central-alameda',
    category: 'mall',
    categoryLabel: 'Centro Comercial',
    subCategoryLabel: 'Mercado Cubierto',
    title: 'Mercado Central Alameda',
    year: '2024',
    area: '21,900 m²',
    scaleAndStatus: '2 Niveles · Construido',
    description: 'Cerchas de madera con claraboyas y nave comercial peatonal abierta.',
    directoryDescription: 'Cerchas de madera con lucernarios y nave peatonal abierta.',
    imageUrl:
      '/images/mercado-central-alameda.jpg',
    imageAlt: 'Mercado de acero y madera Mercado Central Alameda',
    featured: false,
    location: 'Centro Urbano Alameda',
    structuralSystem: 'Nave metálica con cerchas trianguladas de madera y lucernarios norte',
    materials: 'Madera estructural, acero pintado verde mineral y adoquines de granito',
    architecturalNote:
      'Reinterpreta la tipología del mercado tradicional mediante grandes luces continuas, ventilación natural por efecto chimenea y puestos modulares.',
  },
  // Civic 4
  {
    id: 'campus-de-innovacion-urbana',
    category: 'civic',
    categoryLabel: 'Cívico y Urbano',
    subCategoryLabel: 'Campus Educativo',
    title: 'Campus de Innovación Urbana',
    year: '2024',
    area: '12,800 m²',
    scaleAndStatus: '4 Edificios · Construido',
    description: 'Columnata de vidrio y acero que conecta laboratorios y patio central.',
    directoryDescription: 'Columnata de acero y vidrio conectando laboratorios y patio central.',
    imageUrl:
      '/images/campus-de-innovacion-urbana.jpg',
    imageAlt: 'Columnata de vidrio y plaza central Campus de Innovación Urbana',
    featured: false,
    location: 'Distrito Universitario',
    structuralSystem: 'Sistema modular de acero estructural con fachadas desmontables',
    materials: 'Acero laminado, vidrio serigrafiado y terrazas de hormigón pulido',
    architecturalNote:
      'Cuatro volúmenes académicos se enlazan mediante una galería acristalada perimetral que fomenta el encuentro interdisciplinario en torno al patio cívico.',
  },
];

export const CATEGORY_TO_VIEW: Record<ProjectCategory, Exclude<PageView, 'landing' | 'all'>> = {
  building: 'buildings',
  house: 'houses',
  mall: 'malls',
  civic: 'civic',
};

export const CONSULTATION_TYPE_OPTIONS: { value: ProjectCategory; label: string }[] = [
  { value: 'building', label: 'Edificios' },
  { value: 'house', label: 'Casa' },
  { value: 'mall', label: 'Centros Comerciales' },
  { value: 'civic', label: 'Cívico y Urbano' },
];
