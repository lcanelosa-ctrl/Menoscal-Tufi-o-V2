import { ArchitecturalProject, DirectoryMeta, PageView, ProjectCategory } from '../types';

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrCZElNaODr42sTCESDi8g3g_951rRkhzTPLBX08cNz9r9jJkREKHzQKrQPh8Yh7Tm9RD76NScvfoTbMo5MSoZJLBjCk-tuLLnKqPkvLH4c2XpOR-rQRZwGlV1UvjedoS55w7Ylpn7BH_9_FhVoBXDlZ9-hJV4TUTiz92-X--t2hZPAg-xN-XLl1qWn2qxNZmr-e2HhPT5pa58qjFgRzFF9zxv1tKhPgZ95U2RafaWioUjulRF5--UjQ-jAhWA',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrCgTlcoihwWAE_6wuvNKvNdBeZ1gxSa8365wts1Hg1Gup4UCRfeDXxNtkor4pgKSLvGCp-g54cWv-jzW0lWdVXjhwa3P_xbyTl1cHYfjHyHf8JHF8GgKCGcO6HPRjlS4rPjn4LwygJFOjpLdwON5zCC9e1gtK49xOb-TB5MXKMlLBVg2r2RkxRYTaMQNHvITOFzpesyQ97v4_VFfvNWWx4L4dYiAoEiW2zR-KlEJrfSB0T1pH_KjDdaMjFp',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAVLxwvUwVaT-2yupoREQZcOWTOkFFoAwLBSJj-M-nw_s_Y5l5kYfe_3u25sa5o411ChC9n59S124G-681KPuPqzrMWgTbtrx44GszOs1tvBssLqFc1RNFRVjQBLNPzaCVB6eeCge_MqM6eRKtbV2GjMXe5_UvUgYEYv3zEFfOTz7qUNSDkdfbnIotIKs4zH70T0uZRNOT5_4TMvs5Q0z9MjmYuSOwy3eSPy-cmUktImcpsQcRT4Jo',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBty8_tyspTH3Kj0fnhE5Fr_0SxTGZt24dFgCGDv6gigm_S97UWuuZcCORaUGEbm6KDAAyU86DAASiTVBiuaZ7dIVBgpbh1mCh5RBWehb5Ijq2AbDnu-fVo2nKDYD7yxnRR9ypVS77r_hpRmpeHqpjeLQ36TPxVWJaF8rTKWM0ldCJZM42mJHQUkpk-hUE1aqIAe7AnX1pt5siJK_vvHAt6Q7w2hWQgnTACtZyuiOZ5y-Nkk-erLA',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBs6UqD-y2covjUyWE7rCqPXVrJpeyluVWpw3WmB6j5Ps9g8GG8YRgQUC894uPY85qpusG8Np4oD9nHnvng13xnLxsgqmKpMxdZHOVhtgzzfPhodBHrANG9leJ79TfFv0Nzmr6gnKZG_Z2h_DE2LM0Dob2lnpLOhBmxivi2ISsf9KmZpTjHOHD5zXIY5z7lxj9uN8Ej1XKIc0cVfP3sC1ZYgOQ3vZ_OPSeZdvHiIkxEdEc7burgIPa-',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrD1Km1fSYfYxnUMusqS4qZwWXRAmnCKfM5EVJ4aCsoW9yaVaPuTau7Xr5oCJJSS8RtFWIrP2WfIWnFV8munZWAt0-PCzP53OA_jXwzcVbWmx46A8ghIYUe6cAbxRzAghADb8MbDL79t1TLNFNmANxZ8X9fjwzNWzxSOMkNpBWn4tUEzv97ePfWn2dFeNHwzh2lyJF8yQnClh37KVHLooCHYQmTCmmBeJ9lMUcrNAyiMbv4yE5ZithdBnjw7',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrB9a6uK0wHGqupIyuGfAFECjwvcgqFU-gMxQW9dvSbN3eGlF8uHLgGo2DaOmLXn8Gicn-Sul4BBc6htPmJXtn9IbwRaKmeAA58HtdsoTgnfXrrxV-j504y6t_iE8olEvehc14lma4kQj0NXdlob3i7tj7A-Nstntscy0qGamk41kD5rS64C8j4c6wuWpOmPTPlyJ8T_w21_FT6gtjyNkjjW6jfAHcAfRWuysfPi4iTKXqQrE2ip',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrA6v_9K5VAdoMRh_HEEN51Imlr16kML7jCdos5BMoxuyH8OyYYpLJyA2n8sTk0erSMjLP1Gsq6Kz9orcyqGja2h8maLI44nPLrMS2BuWb5iBQQj4Es_9Ok1wvRzQXha1NV1CtbeHCUVosx3SgusWzdvSEI4v7ffEmgLJv7gucKSvKRlaN1CEmjjITVJwsal8IEq5A8gPfw-LKnKgm5GlwBygxvSvoCfYqqNd0bcPhxzbez8zbQB',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAZguqWoWPHtG2oquf6G6Tkna-gcGS1vcH5-qgU6PAk0-F2GSHQnQFn5oq5ldlk7i41-0Ht2TO59YFWigDd4mN8qqUe2GmzGx29tb3t3xJdoCFK10LwwrMlFY3-vtAwb4j-zJEvbtPkhSWH3V1Uh6ShGOIVLpcj0LtO6XfCq1PC3mFw92UokcPDmaHY0DQgbKirBHz4UR5-EpxSYs9Xlp5oocfgXgFnfIre6nhQqT87c_Ri3ZfspG50tjIW',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrCPI11f06c0YXVG_VHUGStM2RfJvJO95IlmH1_UlcGx3HzS2PdJcE9l4vNZbN7hN2n4SvUqWzHROoFqnEZ0ykr5gCWBYA5NrGtVahg4E_7T0zgHlz-GzvJcerdSLtVzhWm0D8FSMY6KzBnvl-WTAPc9LiFXlQfm9YoyMawHBBLps2Or8Mee8lYQBYlypmApqImwDoReSS_6_o8V4wcgYnS14h4-TTZBYBYtEH0oYPmSzeVzl0V0ceu1Kb1cew',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBhO2YWQPpfgkqaoFMAM2l34MnVKURVH3XjEab3c7vhRTPj5wXL9NlYcKb3s_IrwyCsG2vD6fADiz7vvgYxXLCnqLXb2JrQsSSU1n7T-c2Fd-8J2-zSGGExGXRtERn04tW-r8U7JaIbeXqfkQHtQBU1teabdMLxywPZ4aoVZfgqaIIc7u5Ok6skK7u1VR2vSX1zupZseHu4AEmT7goePiGUB86WZj_JENoro84RkGYP1DBsbS-ZxQ',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDuYfM3OP_afYhdumRMrfwdpFoFU1GdMtknw_ox5EruochNjwhoD69pCSs0auOmNynbZbOhjPW0No5jpy1eY36O_kWe5t9xvSk1ngPJpqOvs35dcrKwQPE01P7H_AukVmr_1jBF7oPdcej9rAcn5VFyI6HVpYNR0bTBIbaPD7Ks7sgiRP6lwKszbfmQZprkLIm_Xb70CxVVL9-FFxsW1T32iKKNivCpsyi3F2qTM2KE4sPzrC8',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBoqm0Z2frglEh_XAnAsMqPvbcmJwpHtGQIEQVFFf9Ps5vxZrOtKBsiUyQaDZEU2KrreZGVwsdo8HH9gkqRiy4UwjKS2NA9V8dVS2iWsOCBTOVSquQZXvBGMAdHrn_pm3YN-TF_yAZ0PSPn9nn_pAQp4-xyWlBGYXZEwIxX4bkjJYD1TBHxjC45wnMyJB2vmky3VMYhsYI9EkD0oPM_BY51-ckDtlJ1qJ1gCMk6GkP5bojzKk0-Kg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrC2J25vHxjMSKg64AJTUB1sA_sDD-4wByP8XVfd8dhkKZHFvNk21_FV0Zx8qThC4bel1roVzWU2S1LvY2oSE3YaT40OwWoBHEvEjJmldU8bn73qqJURovBvwoH42NJ7TSch7p7wrRNwyo2MBIowfOSarIjY-s_Jm45RK7ax9v_cEj69hpvKMN7iL3hU-20eXDpqhzxu7LQjKvDuzuSFiDjJm76Z541KNatW9XgDZDxX_smVmLFm9HhhoyTLHw',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDjR7WIkVeBR8O7PjWTuZPWxjPn34bkmWL-fMcm1stoMmIVylZC13x1cV_Lks3KjhTziOGU-WLxfAECe79tRHWpaa-dCg9U9cIg5U2d5hwv1FHCR7kwrzxktKDDj7zHPhdfdmzU4Jz3BUTAWl-2KFEO4v4FLVKlnNjLa93uwP8JiMoba73QvCF_37pCSzYpJY6Z8aS7Hr1Me2fMX9o5lBTh4vlS9gvsg6Ug0zaeNPPa1KZmU-o',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrBfLq6YSdltnGg0oCgnq1IrpTQZEgGdZTOqdpTDSnv5d1NfQd1szi3OVKpdtCS8H5IU0RoNC5BrRTyy9zn1DLJFwooSYB1GOuSqv9HjoEOWLzCtkZGRKaTL_zexKFLVFoDJgvvOeno0j8Za6iORmYrdUIuQ9bAuK7wZYp9Xtp2ExWxIHznGQOL9sK8VsT9_uNa_JtYqbl3XATl-j6oHDdF96lSkFrWdnEQRfQxzBDWxn0WOGkIg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrByUqOHvWWgUYVIMzfGYXF_uT1CqaU9nRuVgWgik9D_5R4AbRXOn9FS40G865JToygjDU7bKhZqHXQTnygE91EanULXY4bTiFdTuMPVCUsYjoSM085MFIerFPb06CuPyFhCxKl-U4klYMLjtC0N8XmBTzLUEhWXwF66XxGpErJynoPga93yIWZ40AHH15emD_TPuYZhEfx9IsHI7LJN61kiQ0_dHfFbIhrVZVHYlEcL92wc2AVfqg',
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
