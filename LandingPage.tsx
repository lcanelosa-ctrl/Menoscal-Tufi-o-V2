import { FormEvent, useEffect, useRef, useState } from 'react';
import { CONSULTATION_TYPE_OPTIONS, HERO_IMAGE, PROJECTS } from '../data/projects';
import { ArchitecturalProject, PageView, ProjectCategory } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';

interface LandingPageProps {
  preselectedType: ProjectCategory | '';
  onClearPreselectedType: () => void;
  onNavigateView: (view: PageView) => void;
  onSelectProject: (project: ArchitecturalProject) => void;
}

const TYPOLOGY_CARDS: {
  view: Exclude<PageView, 'landing'>;
  icon: string;
  title: string;
  subtitle: string;
}[] = [
  {
    view: 'all',
    icon: 'grid_view',
    title: 'Todos los Proyectos',
    subtitle: 'Portafolio completo',
  },
  {
    view: 'buildings',
    icon: 'apartment',
    title: 'Edificios Comerciales',
    subtitle: 'Torres y uso mixto',
  },
  {
    view: 'houses',
    icon: 'home',
    title: 'Casas Privadas',
    subtitle: 'Residencias a medida',
  },
  {
    view: 'malls',
    icon: 'storefront',
    title: 'Centros Comerciales',
    subtitle: 'Paseos y comercios',
  },
  {
    view: 'civic',
    icon: 'location_city',
    title: 'Cívico y Urbano',
    subtitle: 'Cultura y plazas públicas',
  },
];

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function LandingPage({
  preselectedType,
  onClearPreselectedType,
  onNavigateView,
  onSelectProject,
}: LandingPageProps) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState<ProjectCategory | ''>('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [showOverlay, setShowOverlay] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (preselectedType) {
      setProjectType(preselectedType);
      onClearPreselectedType();
    }
  }, [preselectedType, onClearPreselectedType]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setShowOverlay(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isFormReady =
    clientName.trim().length > 0 &&
    clientEmail.trim().length > 0 &&
    projectType.trim().length > 0;

  const selectedLabel =
    CONSULTATION_TYPE_OPTIONS.find((opt) => opt.value === projectType)?.label ?? 'Elige una';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormReady) return;

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim());
    if (!emailValid) {
      setEmailError('Ingresa un correo electrónico válido.');
      return;
    }

    setEmailError('');
    setShowOverlay(true);
    setClientName('');
    setClientEmail('');
    setProjectType('');
  };

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] md:tracking-[-1px] font-semibold text-light-on-surface text-balance">
              Arquitectura para cada escala.
            </h1>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              Edificios, casas y centros comerciales diseñados con claridad estructural.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleScrollToProjects}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-4 rounded-sm font-body text-[14px] leading-[20px] tracking-[0.2px] hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  grid_view
                </span>
                <span>Explorar Proyectos</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <ArchitecturalImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                title="Menoscal Tufiño Proyectos"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section
        id="projects"
        className="border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-medium text-light-on-surface text-balance">
              Obras destacadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {FEATURED_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col h-full text-left hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out cursor-pointer"
              >
                <div className="aspect-[4/3] w-full bg-light-surface-container overflow-hidden">
                  <ArchitecturalImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    title={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                  />
                </div>
                <div className="p-6 flex flex-col gap-1">
                  <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] text-light-primary uppercase tabular-nums">
                    {project.categoryLabel} · {project.area}
                  </span>
                  <h3 className="font-body text-[20px] leading-[28px] text-light-on-surface group-hover:text-light-primary transition-colors duration-150">
                    {project.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* What We Design: Typology Strip */}
      <section
        id="typologies"
        className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 md:py-16 flex flex-col gap-6"
      >
        <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-medium text-light-on-surface text-balance">
          Lo que diseñamos
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4 border-t border-light-outline-variant">
          {TYPOLOGY_CARDS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigateView(item.view)}
              className="group flex items-start gap-4 text-left rounded-sm p-2 -m-2 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 ease-out cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1">
                  <h3 className="font-body text-[16px] leading-[24px] tracking-[0.1px] text-light-on-surface group-hover:text-light-primary transition-colors duration-150 ease-out">
                    {item.title}
                  </h3>
                  <span
                    className="material-symbols-outlined text-[14px] text-light-primary shrink-0 group-hover:translate-x-0.5 transition-transform duration-150"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                  {item.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Studio Metrics & Consultation */}
      <section
        id="studio"
        className="relative border-t border-light-outline-variant bg-light-surface-container-low"
      >
        <div
          id="consultation"
          className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] md:tracking-[-0.25px] font-medium text-light-on-surface text-balance">
              Inicia un proyecto
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-1">
                <span className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-medium text-light-primary tabular-nums">
                  48+
                </span>
                <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                  Obras construidas
                </span>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-1">
                <span className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] font-medium text-light-primary tabular-nums">
                  310K
                </span>
                <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                  Metros cuadrados
                </span>
              </div>
            </div>
          </div>

          <form
            id="consultation-form"
            onSubmit={handleSubmit}
            noValidate
            className="relative lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="client-name"
                className="font-body text-[12px] leading-[16px] tracking-[0.4px] text-light-on-surface"
              >
                Nombre completo
              </label>
              <input
                id="client-name"
                type="text"
                required
                placeholder="..."
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2 font-body text-[14px] leading-[22px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="client-email"
                className="font-body text-[12px] leading-[16px] tracking-[0.4px] text-light-on-surface"
              >
                Correo electrónico
              </label>
              <input
                id="client-email"
                type="email"
                required
                placeholder="..."
                value={clientEmail}
                onChange={(e) => {
                  setClientEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                aria-invalid={emailError ? 'true' : 'false'}
                className="bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2 font-body text-[14px] leading-[22px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              {emailError && (
                <span className="font-body text-[12px] text-light-error">
                  {emailError}
                </span>
              )}
            </div>

            <div
              ref={dropdownRef}
              className="flex flex-col gap-1 sm:col-span-2 relative"
            >
              <label
                id="project-type-label"
                className="font-body text-[12px] leading-[16px] tracking-[0.4px] text-light-on-surface"
              >
                Tipología del proyecto
              </label>
              <button
                ref={triggerRef}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={menuOpen}
                aria-labelledby="project-type-label project-type-value"
                onClick={() => setMenuOpen((prev) => !prev)}
                className={`w-full bg-light-surface border border-light-outline-variant rounded-sm px-4 py-2 font-body text-[14px] leading-[22px] flex items-center justify-between gap-2 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-150 ease-out cursor-pointer ${
                  projectType ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                }`}
              >
                <span id="project-type-value">{selectedLabel}</span>
                <span
                  className={`material-symbols-outlined text-[16px] text-light-on-surface-variant transition-transform duration-150 ease-out ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {menuOpen && (
                <ul
                  role="listbox"
                  aria-labelledby="project-type-label"
                  className="absolute left-0 right-0 top-full mt-1 z-20 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-sm py-1"
                >
                  {CONSULTATION_TYPE_OPTIONS.map((opt) => {
                    const selected = projectType === opt.value;
                    return (
                      <li
                        key={opt.value}
                        role="option"
                        aria-selected={selected}
                        tabIndex={0}
                        onClick={() => {
                          setProjectType(opt.value);
                          setMenuOpen(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setProjectType(opt.value);
                            setMenuOpen(false);
                            triggerRef.current?.focus();
                          } else if (e.key === 'Escape') {
                            setMenuOpen(false);
                            triggerRef.current?.focus();
                          }
                        }}
                        className={`px-4 py-2 font-body text-[14px] leading-[22px] hover:bg-light-surface-container-low hover:text-light-primary cursor-pointer flex items-center justify-between ${
                          selected ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={!isFormReady}
                aria-disabled={!isFormReady}
                className={`inline-flex items-center justify-center gap-2 px-6 py-4 rounded-sm font-body text-[14px] leading-[20px] tracking-[0.2px] transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                  isFormReady
                    ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
                    : 'bg-light-surface-container-high text-light-on-surface-variant border border-light-outline-variant cursor-not-allowed'
                }`}
              >
                <span>Solicitar Consulta</span>
              </button>
            </div>
          </form>
        </div>

        {/* Confirmation Overlay */}
        {showOverlay && (
          <>
            <div
              className="fixed inset-0 z-50 bg-black/35"
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultation-overlay-title"
              onClick={() => setShowOverlay(false)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div
                onClick={() => setShowOverlay(false)}
                className="pointer-events-auto relative w-full max-w-sm rounded-xl bg-light-primary text-light-on-primary px-8 py-8 shadow-md flex flex-col items-center text-center gap-2 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[36px] leading-[42px] text-light-on-primary mb-1"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <h3
                  id="consultation-overlay-title"
                  className="font-headline text-[28px] leading-[34px] font-medium text-light-on-primary"
                >
                  Tu solicitud ha sido enviada
                </h3>
                <p className="font-body text-[12px] leading-[16px] tracking-[0.4px] text-light-on-primary/90">
                  Nos pondremos en contacto contigo lo antes posible.
                </p>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}
